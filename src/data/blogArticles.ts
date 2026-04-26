export type BlogArticle = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imagePosition?: string;
  category: string;
  date: string;
  author: string;
  relatedPostIds: number[];
};

export const blogArticles: BlogArticle[] = [
  {
    id: 1,
    slug: 'hanh-trinh-vui-dau-dia-phuong',
    title: 'Hành trình từ vườn dâu địa phương đến bàn ăn',
    excerpt: 'Khám phá cách những người nông dân tâm huyết chăm sóc từng gốc dâu hữu cơ.',
    content: `
      <h2>Hành trình từ vườn dâu địa phương đến bàn ăn</h2>
      
      <p>Những gốc dâu đỏ cuốn hút này không phải từ xa xôi, mà chính là sản phẩm của những người nông dân tâm huyết vùng đất mênh mang. Vào mùa xuân, khi thời tiết chuyển ấm, họ bắt đầu công việc chăm sóc từ từ từng gốc dâu.</p>

      <h3>Quy trình trồng dâu hữu cơ</h3>
      <ul>
        <li><strong>Chuẩn bị đất:</strong> Họ sử dụng phân hữu cơ tự chế từ rơm rạ và phân gia súc</li>
        <li><strong>Chăm sóc hàng ngày:</strong> Tưới nước vào sáng sớm, tỉa cắt lá non để tập trung dinh dưỡng</li>
        <li><strong>Kiểm soát sâu bệnh:</strong> Dùng phương pháp hữu cơ, không dùng hóa chất độc hại</li>
        <li><strong>Thu hoạch thủ công:</strong> Bám sát từng quả để chọn những quả chín đỏ mọng nước</li>
      </ul>

      <p>Khi đó, để bảo đảm chất lượng tốt nhất, nông dân chọn những quả dâu chín vừa đủ. Những quả này sẽ được bảo quản cẩn thận trong hộp giấy truyền thông để bảo vệ từng quả khỏi tổn thương.</p>

      <h3>Từ vườn tới bàn ăn</h3>
      <p>Quá trình vận chuyển cũng rất quan trọng. Những chiếc xe nhỏ chở dâu từ vườn trực tiếp đến các chợ địa phương hoặc nhà hàng cao cấp. Điều này đảm bảo rằng dâu được bảo quản ở nhiệt độ phù hợp và tươi mới từ lúc rời vườn cho đến khi nằm trên bàn ăn của bạn.</p>

      <p>Hãy chọn những quả dâu địa phương - không chỉ để hỗ trợ nông dân, mà còn để nếm được hương vị thiên nhiên thực sự.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/7457515/pexels-photo-7457515.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 52%',
    category: 'Hành trình nông sản',
    date: '2024-09-15',
    author: 'Nguyễn Văn A',
    relatedPostIds: [3, 5, 6],
  },
  {
    id: 2,
    slug: 'salad-trai-cay-mua-thu',
    title: 'Salad trái cây mùa thu: Sự kết hợp hoàn mỹ',
    excerpt: 'Công thức trộn gợi ý cầu kỳ đặc biệt sử dụng bưởi năm roi và hồng giòn đặc sản.',
    content: `
      <h2>Salad trái cây mùa thu: Sự kết hợp hoàn mỹ</h2>

      <p>Mùa thu là thời gian tuyệt vời nhất để làm salad trái cây. Khi các loại trái cây đặc sản của mùa bắt đầu chín, chúng ta có cơ hội để tạo ra những chiếc salad vừa ngon lại vừa bổ dưỡng.</p>

      <h3>Nguyên liệu chính</h3>
      <ul>
        <li>Bưởi năm roi: 1 quả (vỏ mỏng, thịt mọng nước)</li>
        <li>Hồng giòn: 2-3 quả</li>
        <li>Nho xanh: 150g</li>
        <li>Lựu: 1/2 quả</li>
        <li>Rau mùi tươi: 30g</li>
        <li>Dầu oliu extra virgin: 3 thìa</li>
        <li>Nước chanh tươi: 1 thìa</li>
        <li>Mật ong: 1 thìa</li>
        <li>Muối & tiêu: vừa ăn</li>
      </ul>

      <h3>Cách làm</h3>
      <ol>
        <li>Bóc bưởi từng nhánh, loại bỏ hạt</li>
        <li>Cắt hồng thành những lát mỏng, loại bỏ hạt</li>
        <li>Rửa nho xanh, cắt đôi nếu quá to</li>
        <li>Lấy hạt lựu ra khỏi vỏ</li>
        <li>Trộn nhẹ nhàng tất cả trái cây trong tô lớn</li>
        <li>Pha nước sốt: trộn dầu oliu, nước chanh, mật ong, muối và tiêu</li>
        <li>Rưới nước sốt lên salad, trộn nhẹ</li>
        <li>Rắc rau mùi tươi lên trước khi ăn</li>
      </ol>

      <p>Hôm nay, hãy tự tay chuẩn bị món salad này và cảm nhận hương vị tươi mới của mùa thu.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 48%',
    category: 'Công thức nấu ăn',
    date: '2024-09-10',
    author: 'Trần Thị B',
    relatedPostIds: [1, 4, 5],
  },
  {
    id: 3,
    slug: 'lich-thu-hoach-cam-quyt-mien-tay',
    title: 'Lịch thu hoạch cam quýt tại các tỉnh miền Tây',
    excerpt: 'Bản đồ thời gian cho các loại cam sành, quýt hồng để bạn lựa chọn.',
    content: `
      <h2>Lịch thu hoạch cam quýt tại các tỉnh miền Tây</h2>

      <p>Miền Tây Việt Nam là nguồn cung cấp cam quýt chính của cả nước. Mỗi tỉnh thành lại có thời gian thu hoạch riêng, tùy thuộc vào khí hậu và đặc điểm địa phương.</p>

      <h3>Cam sành tại Cần Thơ</h3>
      <ul>
        <li><strong>Thời gian:</strong> Tháng 9 - Tháng 11</li>
        <li><strong>Đặc điểm:</strong> Vỏ dày, thịt mọng nước, vị ngọt đậm</li>
        <li><strong>Mẹo chọn:</strong> Chọn những quả có cân nặng, vỏ màu cam đều</li>
      </ul>

      <h3>Quýt hồng tại Bến Tre</h3>
      <ul>
        <li><strong>Thời gian:</strong> Tháng 10 - Tháng 12</li>
        <li><strong>Đặc điểm:</strong> Vỏ mỏng, dễ bóc, vị ngọt thanh</li>
        <li><strong>Mẹo chọn:</strong> Chọn quả mềm mại, không khít cứng</li>
      </ul>

      <h3>Cam Mỹ Tho</h3>
      <ul>
        <li><strong>Thời gian:</strong> Tháng 8 - Tháng 10</li>
        <li><strong>Đặc điểm:</strong> Quả to, vị chua nhẹ, thích hợp ép nước</li>
        <li><strong>Mẹo chọn:</strong> Nếu ép nước, chọn quả cứng; nếu ăn trực tiếp, chọn quả mềm</li>
      </ul>

      <h3>Mẹo bảo quản</h3>
      <p>Cam quýt có thể bảo quản ở nhiệt độ phòng trong 1-2 tuần, hoặc trong tủ lạnh lên đến 1 tháng. Bảo quản ở chỗ thoáng mát, không để trực tiếp dưới ánh nắng.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/327098/pexels-photo-327098.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '45% 42%',
    category: 'Mẹo chọn mùa vụ',
    date: '2024-09-05',
    author: 'Phạm Văn C',
    relatedPostIds: [1, 2, 6],
  },
  {
    id: 4,
    slug: 'thuc-uong-thanh-loc-nong-san-dung-mua',
    title: 'Thức uống thanh lọc từ nông sản đúng mùa',
    excerpt: 'Tại sao sử dụng trái cây đúng mùa lại giúp ly sinh tố của bạn giàu dưỡng chất.',
    content: `
      <h2>Thức uống thanh lọc từ nông sản đúng mùa</h2>

      <p>Nước sinh tố từ trái cây đúng mùa không chỉ ngon mà còn cung cấp lượng vitamin, khoáng chất tối ưu cho cơ thể.</p>

      <h3>Tại sao trái cây mùa vụ lại giàu dinh dưỡng hơn?</h3>
      <p>Khi trái cây chín đúng mùa, nó hấp thụ tối đa năng lượng mặt trời và dinh dưỡng từ đất. Điều này làm cho lượng vitamin C, A, và các chất chống oxy hóa cao hơn so với trái cây trồng trong nhà kính hoặc nhập khẩu từ xa.</p>

      <h3>4 công thức nước sinh tố thanh lọc</h3>

      <h4>1. Sinh tố xoài - dâu - ginger</h4>
      <ul>
        <li>Xoài: 1 quả</li>
        <li>Dâu: 100g</li>
        <li>Ginger tươi: 1cm</li>
        <li>Nước dừa: 250ml</li>
        <li>Cách: Cho tất cả vào máy xay, tách lấy nước lạnh</li>
      </ul>

      <h4>2. Sinh tố táo xanh - khóm - húng quế</h4>
      <ul>
        <li>Táo xanh: 2 quả</li>
        <li>Khóm tươi: 1 cây</li>
        <li>Húng quế: 10 lá</li>
        <li>Nước lọc lạnh: 300ml</li>
      </ul>

      <h4>3. Sinh tố cam - cà chua - khóm</h4>
      <ul>
        <li>Cam: 2 quả</li>
        <li>Cà chua: 2 quả nhỏ</li>
        <li>Khóm: 1 cây</li>
        <li>Thêm muối biển một chút</li>
      </ul>

      <h4>4. Sinh tố nho - bưởi - huyết quả</h4>
      <ul>
        <li>Nho đỏ: 150g</li>
        <li>Bưởi: 1/2 quả</li>
        <li>Huyết quả: 1 quả (nếu có)</li>
        <li>Nước và đá</li>
      </ul>

      <p>Những thức uống này không chỉ ngon miệng mà còn giúp cơ thể thanh lọc, tăng năng lượng và cải thiện sức khỏe.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 50%',
    category: 'Công thức nấu ăn',
    date: '2024-08-30',
    author: 'Lê Thị D',
    relatedPostIds: [2, 3, 5],
  },
  {
    id: 5,
    slug: 'ghe-tham-trang-trai-tao-sach-vung-cao',
    title: 'Ghé thăm trang trại táo sạch tại vùng cao',
    excerpt: 'Khám phá quy trình trồng táo không hóa chất và trải nghiệm hái quả trực tiếp.',
    content: `
      <h2>Ghé thăm trang trại táo sạch tại vùng cao</h2>

      <p>Nếu bạn yêu thích các chuyến khám phá nông thôn, trang trại táo vùng cao là một điểm đến lý tưởng. Tại đây, bạn sẽ tìm hiểu cách trồng táo hoàn toàn tự nhiên.</p>

      <h3>Quy trình trồng táo hữu cơ</h3>
      <p>Những cây táo tại trang trại được trồng trên những dải đất cao, nơi nhiệt độ mát mẻ giúp táo phát triển chậm hơn, từ đó tích lũy đủ đường và axit để tạo ra vị chua ngọt hoàn hảo.</p>

      <ul>
        <li><strong>Không dùng hóa chất:</strong> Trang trại hoàn toàn không sử dụng thuốc trừ sâu hóa học</li>
        <li><strong>Kiểm soát sâu bệnh tự nhiên:</strong> Dùng các loài côn trùng bổ ích, phun nước đường</li>
        <li><strong>Phân bón tự nhiên:</strong> Dùng phân hữu cơ từ gia súc và thảo dược lên men</li>
        <li><strong>Tưới nước từ suối:</strong> Nước sạch từ suối ngòn trên núi</li>
      </ul>

      <h3>Trải nghiệm hái quả trực tiếp</h3>
      <p>Du khách có thể tham gia các tour hái táo vào mùa. Mỗi chuyến chỉ kéo dài 2-3 giờ, và bạn sẽ:</p>
      <ul>
        <li>Học cách chọn những quả táo chín vừa đủ</li>
        <li>Hái trực tiếp từ cây và nếm thử</li>
        <li>Mua về những quả tươi nhất với giá sản xuất trực tiếp</li>
        <li>Tham quan nhà máy chế biến táo nếu muốn</li>
      </ul>

      <h3>Thông tin liên hệ</h3>
      <p><strong>Trang trại Táo Sạch Vùng Cao</strong></p>
      <p>Địa chỉ: Xã Y Tý, Sa Pa, Lào Cai</p>
      <p>Điện thoại: 0245-XXX-XXXX</p>
      <p>Mở cửa: Từ tháng 8 - tháng 10 hàng năm</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '60% 42%',
    category: 'Hành trình nông sản',
    date: '2024-08-20',
    author: 'Võ Văn E',
    relatedPostIds: [1, 3, 6],
  },
  {
    id: 6,
    slug: 'meo-bao-quan-trai-cay-mua-thu-tuoi-lau',
    title: 'Mẹo bảo quản trái cây mùa thu tươi lâu',
    excerpt: 'Cách xếp lựu và nho trong tủ lạnh để giữ được độ mọng nước suốt cả tuần lễ.',
    content: `
      <h2>Mẹo bảo quản trái cây mùa thu tươi lâu</h2>

      <p>Mua trái cây tươi là tốt, nhưng nếu không biết cách bảo quản, chúng sẽ nhanh chóng héo úa. Dưới đây là những mẹo giúp bạn giữ trái cây tươi mọng suốt tuần lễ.</p>

      <h3>Nguyên tắc chung</h3>
      <ul>
        <li><strong>Kiểm tra chất lượng:</strong> Loại bỏ những quả bị bầm trước khi bảo quản</li>
        <li><strong>Rửa sạch:</strong> Rửa dưới nước sạch, lau khô bằng khăn mềm</li>
        <li><strong>Tách riêng:</strong> Tách những loại trái cây khác nhau để tránh độc tố ethylene lan truyền</li>
        <li><strong>Bảo quản ở góc riêng:</strong> Không để gần các vật nóng hoặc nơi có ánh nắng trực tiếp</li>
      </ul>

      <h3>Cách bảo quản từng loại trái cây</h3>

      <h4>Nho</h4>
      <ul>
        <li>Bảo quản trong hộp chứa ở kệ dưới cùng tủ lạnh</li>
        <li>Tách những quả kém ra ngay để tránh ảnh hưởng quả còn lại</li>
        <li>Không rửa trước khi bảo quản; chỉ rửa khi ăn</li>
        <li>Tuổi thọ: 1-2 tuần</li>
      </ul>

      <h4>Lựu</h4>
      <ul>
        <li>Bảo quản trong hộp kín ở tủ lạnh</li>
        <li>Sau khi bóc hạt, bảo quản hạt trong hộp kín, lên đến 3 tuần</li>
        <li>Có thể đóng băng để kéo dài thêm thời gian</li>
        <li>Tuổi thọ (toàn bộ): 1 tháng</li>
      </ul>

      <h4>Bưởi & Cam</h4>
      <ul>
        <li>Bảo quản ở nhiệt độ phòng (15-20°C) nếu không quá chín</li>
        <li>Hoặc bảo quản ở kệ dưới tủ lạnh nếu muốn lâu hơn</li>
        <li>Không cần bọc kín, để cách nhau để tránh ẩm mốc</li>
        <li>Tuổi thọ: 2-4 tuần</li>
      </ul>

      <h4>Táo</h4>
      <ul>
        <li>Bảo quản trong hộp kín hoặc túi ni lông có thủng lỗ nhỏ</li>
        <li>Để ở kệ dưới cùng tủ lạnh</li>
        <li>Không để cạnh các rau lá vì táo giải phóng ethylene</li>
        <li>Tuổi thọ: 2-3 tháng</li>
      </ul>

      <h4>Xoài</h4>
      <ul>
        <li>Nếu chưa chín, để ở nhiệt độ phòng</li>
        <li>Nếu đã chín, bảo quản trong tủ lạnh (kéo dài 3-5 ngày)</li>
        <li>Bọc bằng giấy báo để tránh bầm bẩy</li>
        <li>Tuổi thọ (chín): 3-5 ngày</li>
      </ul>

      <h3>Mẹo lưu ý thêm</h3>
      <p><strong>Ethylene (khí chín):</strong> Một số trái cây như táo, xoài, chuối giải phóng khí ethylene khi chín. Không để cùng với trái cây nhạy cảm như nho, lựu, hồng.</p>
      
      <p><strong>Độ ẩm:</strong> Tủ lạnh phát tán độ ẩm, nên bảo quản trong hộp kín hoặc túi ni lông có lỗ để giữ độ ẩm nhưng vẫn lưu thông không khí.</p>
      
      <p><strong>Ánh sáng:</strong> Ánh sáng can thiệp quá trình chín, nên đặt trái cây ở kệ tối hoặc bọc bằng giấy.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/11423584/pexels-photo-11423584.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '68% 52%',
    category: 'Mẹo chọn mùa vụ',
    date: '2024-08-15',
    author: 'Hoàng Thị F',
    relatedPostIds: [1, 3, 4],
  },
  {
    id: 7,
    slug: 'cam-nang-chon-nho-ninh-thuan-chuan-vi',
    title: 'Cẩm nang chọn nho Ninh Thuận chuẩn vị',
    excerpt: 'Cách nhận biết nho Ninh Thuận chính gốc và những mẹo chọn nho ngon từ người nông dân lâu năm.',
    content: `
      <h2>Cẩm nang chọn nho Ninh Thuận chuẩn vị</h2>
      
      <p>Nho Ninh Thuận nổi tiếng trên toàn quốc với vị ngọt tự nhiên, hạt nhỏ, vỏ mỏng và độ mọng nước cao. Tuy nhiên, để chọn được những chùm nho thực sự chất lượng, bạn cần biết một số mẹo sau.</p>

      <h3>Đặc điểm nho Ninh Thuận thật</h3>
      <ul>
        <li><strong>Kích thước:</strong> Hạt nho trung bình, không quá to, màu tím đều</li>
        <li><strong>Độ chín:</strong> Nho chín tự nhiên có màu tím sẫm, lớp bột trắng nhẹ trên vỏ</li>
        <li><strong>Vị chua ngọt:</strong> Vị ngọt đặc trưng, chua thanh, không có vị hóa chất</li>
        <li><strong>Hương thơm:</strong> Hương tự nhiên, không hương phấn</li>
      </ul>

      <h3>Cách chọn chùm nho tốt</h3>
      <p><strong>Nhìn:</strong> Chọn những chùm nho có hạt đều, không có hạt úa hoặc bị bầm đen. Tránh những chùm có nhiều hạt rơi.</p>
      
      <p><strong>Cầm:</strong> Chùm nho tốt có độ cứng vừa phải, không quá mềm. Khi cầm nhẹ, hạt không bị rơi tung.</p>
      
      <p><strong>Nếm:</strong> Hạt nho chín đúng độ có vị ngọt đậm, chua thanh, hạt to và mọng nước.</p>

      <h3>Thời gian mua nho Ninh Thuận</h3>
      <p>Nho Ninh Thuận có hai mùa thu hoạch chính:</p>
      <ul>
        <li><strong>Mùa hè (tháng 5-7):</strong> Nho sớm, vị sẽ nhẹ hơn</li>
        <li><strong>Mùa thu (tháng 8-10):</strong> Nho chín muộn, vị ngọt đậm nhất</li>
      </ul>

      <p>Bạn nên mua nho Ninh Thuận vào mùa thu để có chất lượng tốt nhất!</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '35% 58%',
    category: 'Mẹo chọn mùa vụ',
    date: '2024-09-20',
    author: 'Võ Thị G',
    relatedPostIds: [1, 2, 6],
  },
  {
    id: 8,
    slug: '5-loai-nuoc-ep-mua-thu-tang-suc-de-khang',
    title: '5 loại nước ép mùa thu tăng sức đề kháng',
    excerpt: 'Những công thức nước ép đơn giản từ trái cây mùa thu giúp tăng cường sức khỏe và miễn dịch.',
    content: `
      <h2>5 loại nước ép mùa thu tăng sức đề kháng</h2>

      <p>Khi mùa thu đến, cơ thể chúng ta cần tăng cường sức đề kháng để chống lại những bệnh do thay đổi mùa. Nước ép từ trái cây mùa thu là cách tuyệt vời để cung cấp vitamin và khoáng chất tự nhiên.</p>

      <h3>1. Nước ép cam - cà rốt - ginger</h3>
      <ul>
        <li>Cam: 3 quả</li>
        <li>Cà rốt: 2-3 củ nhỏ</li>
        <li>Ginger tươi: 2cm</li>
        <li>Lợi ích: Giàu vitamin C, giúp tăng sức đề kháng, chống viêm</li>
      </ul>

      <h3>2. Nước ép bưởi - quýt - xoài</h3>
      <ul>
        <li>Bưởi: 1/2 quả</li>
        <li>Quýt: 2 quả</li>
        <li>Xoài: 1 quả</li>
        <li>Lợi ích: Cụm vitamin A, C, tăng năng lượng, làm đẹp da</li>
      </ul>

      <h3>3. Nước ép nho - lựu - thạch đen</h3>
      <ul>
        <li>Nho đỏ: 200g</li>
        <li>Lựu: 1 quả</li>
        <li>Thạch đen: một ít (nếu có)</li>
        <li>Lợi ích: Giàu polyphenol, chống oxy hóa, bảo vệ tim mạch</li>
      </ul>

      <h3>4. Nước ép táo xanh - dâu - mật ong</h3>
      <ul>
        <li>Táo xanh: 2 quả</li>
        <li>Dâu: 100g</li>
        <li>Mật ong: 1 thìa</li>
        <li>Lợi ích: Giúp tiêu hóa, giàu chất xơ, duy trì cân nặng</li>
      </ul>

      <h3>5. Nước ép ổi - cam - chanh</h3>
      <ul>
        <li>Ổi: 2-3 quả</li>
        <li>Cam: 1 quả</li>
        <li>Chanh: 1/2 quả</li>
        <li>Lợi ích: Vitamin C cực cao, bảo vệ màng nhân</li>
      </ul>

      <h3>Mẹo ép nước tươi</h3>
      <p>Ép nước sáng sớm và uống ngay để giữ lại tối đa vitamin. Tránh thêm đường, hãy thưởng thức vị tự nhiên của trái cây.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '35% 55%',
    category: 'Công thức nấu ăn',
    date: '2024-09-18',
    author: 'Trần Văn H',
    relatedPostIds: [2, 4, 5],
  },
  {
    id: 9,
    slug: 'bi-quyet-lam-banh-tao-nuong-kieu-truyen-thong',
    title: 'Bí quyết làm bánh táo nướng kiểu truyền thống',
    excerpt: 'Công thức bánh táo nướng mềm xốp với mùi táo thơm nức, vị ngọt tự nhiên từ trái cây mùa thu.',
    content: `
      <h2>Bí quyết làm bánh táo nướng kiểu truyền thống</h2>

      <p>Bánh táo nướng là một trong những món tráng miệng kinh điển của mùa thu. Với công thức truyền thống này, bạn sẽ có một chiếc bánh mềm xốp, thơm mùi táo tự nhiên.</p>

      <h3>Nguyên liệu</h3>
      <ul>
        <li>Bột mì: 300g</li>
        <li>Trứng gà: 3 quả</li>
        <li>Đường trắng: 150g</li>
        <li>Bơ: 100g (mềm)</li>
        <li>Táo: 5-6 quả (cắt thành lát mỏng)</li>
        <li>Baking powder: 1 thìa cà phê</li>
        <li>Muối: một chút</li>
        <li>Vani: 1 thìa cà phê</li>
        <li>Nước ấm: 100ml</li>
      </ul>

      <h3>Cách làm</h3>
      <ol>
        <li><strong>Chuẩn bị:</strong> Bật lò nướng 180°C. Chống bao bột mì, baking powder, muối lại.</li>
        <li><strong>Trộn bơ và đường:</strong> Trộn bơ mềm với đường cho đến khi xốp nhẹ.</li>
        <li><strong>Thêm trứng:</strong> Từng chút một thêm trứng vào hỗn hợp bơ đường, khuấy đều.</li>
        <li><strong>Thêm vani:</strong> Bỏ vani vào hỗn hợp.</li>
        <li><strong>Trộn bột:</strong> Lần lượt thêm bột đã chống với nước ấm, khuấy từ từ.</li>
        <li><strong>Sắp xếp táo:</strong> Đổ một nửa hỗn hợp vào khuôn, lát táo lên, rồi đổ nốt hỗn hợp còn lại.</li>
        <li><strong>Nướng:</strong> Nướng 40-45 phút ở 180°C cho đến khi bánh vàng ánh kim.</li>
        <li><strong>Kiểm tra:</strong> Dùng que tăm chọc vào giữa bánh, nếu không có bột dính là bánh chín.</li>
      </ol>

      <h3>Mẹo thêm</h3>
      <p>Dùng táo xanh hoặc táo gala để có vị chua ngọt cân bằng. Lát táo mỏng để dễ chín khi nướng. Bánh sẽ thơm hơn nếu bạn dùng bơ thực phẩm chất lượng cao.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/1937740/pexels-photo-1937740.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '55% 45%',
    category: 'Công thức nấu ăn',
    date: '2024-09-12',
    author: 'Ngô Thị I',
    relatedPostIds: [2, 4, 5],
  },
  {
    id: 10,
    slug: 'tai-sao-nen-ung-ho-nong-san-dia-phuong',
    title: 'Tại sao nên ủng hộ nông sản địa phương?',
    excerpt: 'Những lý do tại sao việc chọn nông sản địa phương không chỉ tốt cho sức khỏe mà còn tốt cho cộng đồng.',
    content: `
      <h2>Tại sao nên ủng hộ nông sản địa phương?</h2>

      <p>Khi bạn chọn nông sản địa phương, bạn không chỉ đưa ra lựa chọn tốt cho sức khỏe của gia đình, mà còn đóng góp cho nền kinh tế địa phương và bảo vệ môi trường.</p>

      <h3>1. Tươi mới hơn, bổ dưỡng hơn</h3>
      <p>Nông sản địa phương được thu hoạch khi chín đủ độ và vận chuyển trực tiếp từ vườn đến bàn ăn của bạn. Điều này có nghĩa là chúng giữ lại tối đa vitamin, khoáng chất và chất xơ mà nông sản nhập khẩu từ xa không có.</p>

      <h3>2. An toàn hơn</h3>
      <p>Nông sản địa phương bạn có thể truy vết được nguồn gốc. Bạn biết chính xác nó được trồng ở đâu, ai là người chăm sóc. Điều này giúp giảm rủi ro về thuốc trừ sâu không được phép và hóa chất có hại.</p>

      <h3>3. Hỗ trợ nông dân địa phương</h3>
      <p>Khi bạn mua nông sản địa phương, tiền của bạn trực tiếp vào túi nông dân, giúp họ có cuộc sống tốt hơn và duy trì nghề trồng trọt. Nông dân bé lẻ là xương sống của xã hội nông thôn.</p>

      <h3>4. Bảo vệ môi trường</h3>
      <p>Nông sản địa phương không cần vận chuyển từ xa xôi, điều này giảm lượng khí thải carbon. Ngoài ra, nông dân địa phương thường áp dụng phương pháp canh tác bền vững hơn.</p>

      <h3>5. Hỗ trợ nền kinh tế địa phương</h3>
      <p>Tiền từ việc mua nông sản địa phương lưu lại trong cộng đồng, giúp phát triển các doanh nghiệp liên quan như chế biến, thương mại, vận chuyển.</p>

      <h3>6. Đa dạng hóa cung cấp thực phẩm</h3>
      <p>Khi hỗ trợ nông dân địa phương, bạn khuyến khích họ trồng nhiều loại nông sản đa dạng, tạo ra sự phong phú trong thực đơn của gia đình bạn.</p>

      <h3>Hành động ngay!</h3>
      <p>Từ hôm nay, hãy ưu tiên chọn nông sản địa phương khi đi chợ. Bạn sẽ tận hưởng thực phẩm tươi mới, an toàn và đóng góp tích cực cho cộng đồng.</p>
    `,
    imageUrl: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '65% 55%',
    category: 'Hành trình nông sản',
    date: '2024-09-08',
    author: 'Phan Văn K',
    relatedPostIds: [1, 3, 5],
  },
];


export function getBlogArticleById(id: number): BlogArticle | undefined {
  return blogArticles.find((article) => article.id === id);
}

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function getRelatedArticles(articleId: number, limit: number = 3): BlogArticle[] {
  const article = getBlogArticleById(articleId);
  if (!article) return [];

  return article.relatedPostIds
    .slice(0, limit)
    .map((id) => getBlogArticleById(id))
    .filter((article) => article !== undefined) as BlogArticle[];
}
