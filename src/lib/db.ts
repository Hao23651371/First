import sql from 'mssql';

let pool: sql.ConnectionPool | null = null;

function getConfig(): sql.config {
  return {
    server: process.env.SQLSERVER_HOST ?? 'localhost',
    user: process.env.SQLSERVER_USER ?? 'sa',
    password: process.env.SQLSERVER_PASSWORD ?? 'sapassword',
    database: process.env.SQLSERVER_DATABASE ?? 'freshfruit',
    port: Number(process.env.SQLSERVER_PORT ?? 1433),
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  };
}

async function getPool() {
  if (pool && pool.connected) return pool;

  pool = await new sql.ConnectionPool(getConfig()).connect();
  return pool;
}

export async function query<T = any>(statement: string, params?: unknown[]) {
  const p = await getPool();
  const request = p.request();

  (params ?? []).forEach((value, index) => {
    request.input(`p${index + 1}`, value as any);
  });

  let paramIndex = 0;
  const normalizedStatement = statement.replace(/\?/g, () => `@p${++paramIndex}`);
  const result = await request.query(normalizedStatement);
  return result.recordset as T;
}

// Transaction helper
export async function transaction<T>(
  callback: (txnQuery: (statement: string, params?: unknown[]) => Promise<any>) => Promise<T>
): Promise<T> {
  const p = await getPool();
  const request = p.request();

  try {
    await request.batch('BEGIN TRANSACTION');

    // Create a query function that uses the same pool connection within transaction
    const txnQuery = async (statement: string, params?: unknown[]) => {
      const req = p.request();
      (params ?? []).forEach((value, index) => {
        req.input(`p${index + 1}`, value as any);
      });

      let paramIndex = 0;
      const normalizedStatement = statement.replace(/\?/g, () => `@p${++paramIndex}`);
      const result = await req.query(normalizedStatement);
      return result.recordset;
    };

    const result = await callback(txnQuery);
    await request.batch('COMMIT TRANSACTION');
    return result;
  } catch (error) {
    try {
      await request.batch('ROLLBACK TRANSACTION');
    } catch (rollbackError) {
      console.error('Rollback failed:', rollbackError);
    }
    throw error;
  }
}

export const db = { getPool, query, transaction };
export default { getPool, query, transaction };
