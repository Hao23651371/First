/* eslint-disable @typescript-eslint/no-explicit-any */
declare module 'mssql' {
  const sql: any;
  export default sql;
}

declare module 'xlsx' {
  const XLSX: any;
  export = XLSX;
}
