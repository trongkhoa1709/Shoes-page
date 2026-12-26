/* ==========================================================================
   STRIDE — Shared Mock Data (Production Frontend)
   All placeholder content marked [NỘI DUNG TẠM] / [TEMP]
   ========================================================================== */
(function (global) {
  'use strict';

  const SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

  const COLORS = {
    black: { key: 'black', hex: '#111111', vi: 'Đen', en: 'Black' },
    white: { key: 'white', hex: '#FFFFFF', vi: 'Trắng', en: 'White' },
    grey: { key: 'grey', hex: '#707072', vi: 'Xám', en: 'Grey' },
    orange: { key: 'orange', hex: '#FF7334', vi: 'Cam', en: 'Orange' }
  };

  const COLLECTIONS = [
    {
      slug: 'court',
      nameVi: 'Court Series — Bóng rổ',
      nameEn: 'Court Series — Basketball',
      descVi: 'Bộ sưu tập tối giản tập trung vào độ bám sân, khoá cổ chân chắc chắn và lực bật ổn định cho thi đấu tốc độ cao. [NỘI DUNG TẠM]',
      descEn: 'Minimalist court collection built for multi-directional traction, ankle lockdown, and responsive bounce. [PLACEHOLDER]',
      img: 'assets/images/collection-court.jpg'
    },
    {
      slug: 'pace',
      nameVi: 'Pace Series — Chạy bộ',
      nameEn: 'Pace Series — Running',
      descVi: 'Thiết kế lưới thoáng khí kết hợp đế foam siêu nhẹ đàn hồi giúp duy trì nhịp chạy bền bỉ mỗi ngày. [NỘI DUNG TẠM]',
      descEn: 'Breathable engineered mesh paired with responsive lightweight foam to sustain every mile. [PLACEHOLDER]',
      img: 'assets/images/shoe-running.jpg'
    },
    {
      slug: 'clean',
      nameVi: 'Clean Low — Sneaker',
      nameEn: 'Clean Low — Sneaker',
      descVi: 'Phom dáng thấp sắc nét, chất liệu dễ vệ sinh, phối hợp linh hoạt từ đi học, đi làm tới dạo phố. [NỘI DUNG TẠM]',
      descEn: 'Sharp low-top silhouette with easy-care uppers that move effortlessly from street to studio. [PLACEHOLDER]',
      img: 'assets/images/shoe-sneaker.jpg'
    },
    {
      slug: 'spark',
      nameVi: 'Spark Junior — Trẻ em',
      nameEn: 'Spark Junior — Kids',
      descVi: 'Êm nhẹ, bền bỉ và dễ xỏ cho đôi chân năng động của trẻ em từ sân trường tới sân chơi. [NỘI DUNG TẠM]',
      descEn: 'Soft, durable, and easy-to-wear athletic shoes engineered for active young feet. [PLACEHOLDER]',
      img: 'assets/images/shoe-kids.jpg'
    }
  ];

  const PRODUCTS = [
    {
      id: 'stride-court-01',
      slug: 'stride-court-pulse-01',
      name: 'STRIDE Court Pulse 01',
      category: 'basketball',
      gender: 'unisex',
      collection: 'court',
      price: 2890000,
      comparePrice: null,
      badges: ['new', 'bestseller'],
      rating: 4.9,
      reviewsCount: 84,
      releasedAt: '2026-12-18',
      soldCount: 412,
      img: 'assets/images/shoe-basketball.jpg',
      gallery: ['assets/images/shoe-basketball.jpg', 'assets/images/collection-court.jpg', 'assets/images/hero-stride.jpg'],
      altVi: 'Giày bóng rổ STRIDE Court Pulse 01 phối trắng đen điểm cam',
      altEn: 'STRIDE Court Pulse 01 basketball shoe in white, black and burnt orange',
      colors: ['white', 'black', 'orange'],
      sizes: [38, 39, 40, 41, 42, 43, 44, 45],
      stock: { 38: 4, 39: 11, 40: 14, 41: 9, 42: 18, 43: 6, 44: 3, 45: 0 },
      descVi: 'Đế cao su xương cá đa hướng cho độ bám vượt trội trên sân gỗ và xi măng. Upper knit ôm chân cùng đệm gót đàn hồi giảm chấn khi tiếp đất. [NỘI DUNG TẠM]',
      descEn: 'Multi-directional herringbone outsole delivers reliable grip indoors and outdoors, paired with a breathable knit upper and responsive heel cushion. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~345g (size EU 42)', 'Chất liệu: Knit kỹ thuật & TPU gia cố', 'Đế giữa: Foam đàn hồi kép', 'Mặt sân: Indoor / Outdoor'],
      specsEn: ['Weight: ~345g (EU 42)', 'Upper: Engineered knit & TPU cage', 'Midsole: Dual-density responsive foam', 'Surface: Indoor / Outdoor']
    },
    {
      id: 'stride-pace-aero',
      slug: 'stride-pace-aero-pro',
      name: 'STRIDE Pace Aero Pro',
      category: 'running',
      gender: 'men',
      collection: 'pace',
      price: 2290000,
      comparePrice: 2790000,
      badges: ['sale', 'bestseller'],
      rating: 4.8,
      reviewsCount: 119,
      releasedAt: '2026-11-28',
      soldCount: 530,
      img: 'assets/images/shoe-running.jpg',
      gallery: ['assets/images/shoe-running.jpg', 'assets/images/hero-stride.jpg', 'assets/images/shoe-basketball.jpg'],
      altVi: 'Giày chạy bộ STRIDE Pace Aero Pro màu đen lưới đế trắng',
      altEn: 'STRIDE Pace Aero Pro running shoe in matte black mesh and white midsole',
      colors: ['black', 'grey'],
      sizes: [39, 40, 41, 42, 43, 44, 45, 46],
      stock: { 39: 8, 40: 15, 41: 12, 42: 7, 43: 3, 44: 5, 45: 2, 46: 1 },
      descVi: 'Thiết kế khí động học với lớp lưới siêu thoáng, đế cong tự nhiên hỗ trợ chuyển tiếp gót-mũi mượt mà cho các bài chạy tempo và chạy dài. [NỘI DUNG TẠM]',
      descEn: 'Aerodynamic breathable mesh with a rocker-geometry foam midsole built for smooth heel-to-toe transitions on tempo and daily runs. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~248g (size EU 42)', 'Độ chênh gót-mũi: 8mm', 'Chất liệu: Mesh 2 lớp thoáng khí', 'Ứng dụng: Chạy bộ 5K – 21K'],
      specsEn: ['Weight: ~248g (EU 42)', 'Drop: 8mm', 'Upper: Dual-layer breathable mesh', 'Use: Daily running 5K – 21K']
    },
    {
      id: 'stride-clean-low',
      slug: 'stride-clean-low-leather',
      name: 'STRIDE Clean Low Leather',
      category: 'sneaker',
      gender: 'women',
      collection: 'clean',
      price: 1890000,
      comparePrice: null,
      badges: ['new'],
      rating: 4.9,
      reviewsCount: 62,
      releasedAt: '2026-12-12',
      soldCount: 280,
      img: 'assets/images/shoe-sneaker.jpg',
      gallery: ['assets/images/shoe-sneaker.jpg', 'assets/images/shoe-kids.jpg', 'assets/images/shoe-basketball.jpg'],
      altVi: 'Giày sneaker STRIDE Clean Low Leather trắng kem gót đen',
      altEn: 'STRIDE Clean Low Leather sneaker in off-white with black heel tab',
      colors: ['white', 'black'],
      sizes: [35, 36, 37, 38, 39, 40, 41],
      stock: { 35: 6, 36: 12, 37: 16, 38: 9, 39: 4, 40: 2, 41: 0 },
      descVi: 'Đôi sneaker trắng tối giản không lỗi mốt với da tổng hợp mịn dễ lau chùi, gót đen tương phản và đế cao su khâu chắc chắn. [NỘI DUNG TẠM]',
      descEn: 'Timeless minimalist low-top sneaker crafted with smooth wipe-clean leather, contrast black heel tab, and stitched rubber cupsole. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~310g (size EU 38)', 'Chất liệu: Da mềm phủ mịn', 'Lót trong: Đệm nhớ êm chân', 'Phong cách: Hằng ngày / Dạo phố'],
      specsEn: ['Weight: ~310g (EU 38)', 'Upper: Smooth coated leather', 'Insole: Cushioned comfort footbed', 'Style: Everyday / Street']
    },
    {
      id: 'stride-spark-jr',
      slug: 'stride-spark-junior',
      name: 'STRIDE Spark Junior',
      category: 'sneaker',
      gender: 'kids',
      collection: 'spark',
      price: 1190000,
      comparePrice: 1490000,
      badges: ['sale', 'new'],
      rating: 4.7,
      reviewsCount: 41,
      releasedAt: '2026-12-08',
      soldCount: 195,
      img: 'assets/images/shoe-kids.jpg',
      gallery: ['assets/images/shoe-kids.jpg', 'assets/images/shoe-basketball.jpg'],
      altVi: 'Giày thể thao trẻ em STRIDE Spark Junior trắng xám điểm cam',
      altEn: 'STRIDE Spark Junior kids sneaker in white, charcoal and orange accent',
      colors: ['orange', 'white', 'black'],
      sizes: [35, 36, 37, 38, 39],
      stock: { 35: 10, 36: 14, 37: 11, 38: 4, 39: 3 },
      descVi: 'Đôi giày thể thao trẻ em nhẹ, đàn hồi tốt kèm tab kéo gót cam nổi bật giúp bé tự xỏ dễ dàng mỗi sáng. [NỘI DUNG TẠM]',
      descEn: 'Lightweight, cushioned youth sneaker with an easy-grab orange heel tab for effortless on-and-off wear. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~215g (size EU 36)', 'Chất liệu: Lưới mềm + lớp bảo vệ mũi', 'Đế: Foam EVA siêu nhẹ chống trượt'],
      specsEn: ['Weight: ~215g (EU 36)', 'Upper: Soft mesh + toe guard', 'Outsole: Slip-resistant lightweight EVA']
    },
    {
      id: 'stride-court-elevate',
      slug: 'stride-court-elevate-mid',
      name: 'STRIDE Court Elevate Mid',
      category: 'basketball',
      gender: 'men',
      collection: 'court',
      price: 3190000,
      comparePrice: null,
      badges: ['new'],
      rating: 4.9,
      reviewsCount: 53,
      releasedAt: '2026-12-15',
      soldCount: 170,
      img: 'assets/images/collection-court.jpg',
      gallery: ['assets/images/collection-court.jpg', 'assets/images/shoe-basketball.jpg'],
      altVi: 'Giày bóng rổ cổ lửng STRIDE Court Elevate Mid phối trắng đen cam',
      altEn: 'STRIDE Court Elevate Mid basketball shoe in white, black and orange',
      colors: ['orange', 'black', 'white'],
      sizes: [40, 41, 42, 43, 44, 45, 46],
      stock: { 40: 6, 41: 9, 42: 12, 43: 8, 44: 2, 45: 1, 46: 0 },
      descVi: 'Phiên bản cổ lửng gia cố cổ chân tối ưu cho vị trí tiền phong và trung phong, đệm gót rộng tăng ổn định khi tranh chấp trên không. [NỘI DUNG TẠM]',
      descEn: 'Mid-cut silhouette with reinforced ankle collar and wide heel cushioning for stability on rebounds and drives. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~390g (size EU 42)', 'Cổ giày: Mid-cut đệm dày', 'Mặt sân: Indoor / Outdoor'],
      specsEn: ['Weight: ~390g (EU 42)', 'Collar: Padded mid-cut', 'Surface: Indoor / Outdoor']
    },
    {
      id: 'stride-pace-women',
      slug: 'stride-pace-lite-women',
      name: 'STRIDE Pace Lite Women',
      category: 'running',
      gender: 'women',
      collection: 'pace',
      price: 2090000,
      comparePrice: 2490000,
      badges: ['sale'],
      rating: 4.8,
      reviewsCount: 77,
      releasedAt: '2026-11-18',
      soldCount: 310,
      img: 'assets/images/shoe-running.jpg',
      gallery: ['assets/images/shoe-running.jpg', 'assets/images/shoe-sneaker.jpg'],
      altVi: 'Giày chạy bộ nữ STRIDE Pace Lite Women màu đen đế trắng',
      altEn: 'STRIDE Pace Lite Women running shoe in black with white midsole',
      colors: ['black', 'white'],
      sizes: [35, 36, 37, 38, 39, 40, 41],
      stock: { 35: 5, 36: 13, 37: 15, 38: 10, 39: 7, 40: 2, 41: 3 },
      descVi: 'Tối ưu phom gót thon gọn cho bàn chân nữ, trọng lượng siêu nhẹ cho cảm giác bay bổng trong từng buổi chạy sáng. [NỘI DUNG TẠM]',
      descEn: 'Tailored narrower heel fit with featherlight cushioning for effortless morning runs and gym workouts. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~218g (size EU 38)', 'Độ chênh gót-mũi: 8mm', 'Ứng dụng: Chạy bộ / Gym'],
      specsEn: ['Weight: ~218g (EU 38)', 'Drop: 8mm', 'Use: Running / Training']
    },
    {
      id: 'stride-clean-court',
      slug: 'stride-clean-street-classic',
      name: 'STRIDE Clean Street Classic',
      category: 'fashion',
      gender: 'unisex',
      collection: 'clean',
      price: 1690000,
      comparePrice: null,
      badges: ['bestseller'],
      rating: 4.8,
      reviewsCount: 145,
      releasedAt: '2026-10-30',
      soldCount: 640,
      img: 'assets/images/shoe-sneaker.jpg',
      gallery: ['assets/images/shoe-sneaker.jpg', 'assets/images/collection-court.jpg'],
      altVi: 'Giày thời trang STRIDE Clean Street Classic trắng kem tối giản',
      altEn: 'STRIDE Clean Street Classic lifestyle shoe in minimalist off-white',
      colors: ['white', 'grey', 'black'],
      sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
      stock: { 36: 7, 37: 9, 38: 14, 39: 11, 40: 16, 41: 12, 42: 8, 43: 3, 44: 4 },
      descVi: 'Mẫu sneaker bán chạy nhất của STRIDE nhờ phom dáng gọn gàng, phối màu trung tính dễ kết hợp cùng mọi outfit tối giản. [NỘI DUNG TẠM]',
      descEn: 'Our bestselling everyday silhouette combining neutral minimalist tones with all-day comfort. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~305g (size EU 40)', 'Chất liệu: Da mềm + đế cao su tự nhiên'],
      specsEn: ['Weight: ~305g (EU 40)', 'Upper: Soft leather + rubber cupsole']
    },
    {
      id: 'stride-tempo-night',
      slug: 'stride-tempo-night-runner',
      name: 'STRIDE Tempo Night Runner',
      category: 'running',
      gender: 'unisex',
      collection: 'pace',
      price: 2590000,
      comparePrice: null,
      badges: ['new'],
      rating: 4.9,
      reviewsCount: 38,
      releasedAt: '2026-12-19',
      soldCount: 142,
      img: 'assets/images/hero-stride.jpg',
      gallery: ['assets/images/hero-stride.jpg', 'assets/images/shoe-running.jpg'],
      altVi: 'Giày chạy bộ phản quang STRIDE Tempo Night Runner đen trắng cam',
      altEn: 'STRIDE Tempo Night Runner shoe in black, white and orange accent',
      colors: ['black', 'orange'],
      sizes: [37, 38, 39, 40, 41, 42, 43, 44],
      stock: { 37: 4, 38: 6, 39: 9, 40: 11, 41: 10, 42: 8, 43: 5, 44: 1 },
      descVi: 'Tích hợp chi tiết phản quang tinh tế quanh gót và mũi giày, tối ưu an toàn cho người yêu chạy bộ buổi tối. [NỘI DUNG TẠM]',
      descEn: 'Subtle reflective heel and toe details engineered for evening and early-morning city runs. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~252g (size EU 42)', 'Chi tiết: Dải phản quang 360°'],
      specsEn: ['Weight: ~252g (EU 42)', 'Detail: 360° reflective trim']
    },
    {
      id: 'stride-jr-court',
      slug: 'stride-court-mini-hoops',
      name: 'STRIDE Court Mini Hoops',
      category: 'basketball',
      gender: 'kids',
      collection: 'spark',
      price: 1390000,
      comparePrice: 1690000,
      badges: ['sale'],
      rating: 4.8,
      reviewsCount: 29,
      releasedAt: '2026-11-22',
      soldCount: 120,
      img: 'assets/images/shoe-kids.jpg',
      gallery: ['assets/images/shoe-kids.jpg', 'assets/images/collection-court.jpg'],
      altVi: 'Giày bóng rổ trẻ em STRIDE Court Mini Hoops trắng xám cam',
      altEn: 'STRIDE Court Mini Hoops kids basketball shoe in white, grey and orange',
      colors: ['white', 'orange'],
      sizes: [35, 36, 37, 38, 39],
      stock: { 35: 8, 36: 11, 37: 5, 38: 2, 39: 4 },
      descVi: 'Bản thu gọn năng động cho các cầu thủ nhí với đế bám tốt và đệm bảo vệ gót êm ái. [NỘI DUNG TẠM]',
      descEn: 'Scaled-down hoops performance offering stable traction and cushioned landings for young athletes. [PLACEHOLDER]',
      specsVi: ['Trọng lượng: ~245g (size EU 36)', 'Đế: Cao su bám sân trường'],
      specsEn: ['Weight: ~245g (EU 36)', 'Outsole: Multi-surface court rubber']
    }
  ];

  const NEWS = [
    {
      slug: 'chon-giay-bong-ro-theo-vi-tri',
      category: 'guide',
      categoryVi: 'Hướng dẫn chọn giày',
      categoryEn: 'Buying Guide',
      date: '2026-12-20',
      img: 'assets/images/collection-court.jpg',
      titleVi: 'Cách chọn giày bóng rổ theo vị trí thi đấu và mặt sân',
      titleEn: 'How to pick basketball shoes by position and court surface',
      excerptVi: 'Mẹo chọn độ bám, đệm gót và cổ giày phù hợp khi chơi sân trong nhà hoặc ngoài trời.',
      excerptEn: 'Practical tips on outsole traction, heel cushioning, and ankle support indoors or outdoors.',
      bodyVi: [
        'Hậu vệ dẫn bóng (Guard) thường ưu tiên trọng lượng nhẹ, cổ thấp linh hoạt và vân đế bám đa hướng để đổi hướng đột ngột. Trong khi đó, tiền phong hoặc trung phong cần đệm gót dày hơn và cổ lửng bảo vệ cổ chân khi tiếp đất. [NỘI DUNG TẠM]',
        'Nếu bạn chủ yếu chơi sân bê tông ngoài trời, hãy chọn chất liệu cao su đế dày có rãnh sâu để chống mài mòn nhanh. Với sân gỗ trong nhà, cao su mềm sẽ cho cảm giác rít sân tốt hơn. [NỘI DUNG TẠM]',
        'Cuối cùng, hãy chừa khoảng 0.5–1cm ở mũi chân khi mang tất thi đấu dày để tránh bị dập ngón khi dừng gấp. [NỘI DUNG TẠM]'
      ],
      bodyEn: [
        'Guards generally favor lightweight low-top silhouettes with aggressive multi-directional grip for quick cuts. Forwards and centers often benefit from extra heel impact protection and mid-cut ankle lockdown. [PLACEHOLDER]',
        'For outdoor asphalt courts, look for thicker rubber compounds and deeper tread grooves. Softer rubber shines on clean indoor hardwood floors. [PLACEHOLDER]',
        'Always leave 0.5–1 cm of space at the toe box while wearing your thick game socks to prevent toe jam on hard stops. [PLACEHOLDER]'
      ]
    },
    {
      slug: '5-buoc-do-chan-size-eu',
      category: 'guide',
      categoryVi: 'Hướng dẫn chọn giày',
      categoryEn: 'Sizing Guide',
      date: '2026-12-16',
      img: 'assets/images/shoe-running.jpg',
      titleVi: '5 bước đo bàn chân tại nhà để chọn đúng size EU',
      titleEn: '5-step guide to measuring your feet at home for EU sizing',
      excerptVi: 'Tránh bị chật mũi hoặc tuột gót khi đặt giày online chỉ với một tờ giấy và thước kẻ.',
      excerptEn: 'Avoid tight toes or heel slip when buying shoes online with just paper and a ruler.',
      bodyVi: [
        'Thời điểm đo chân chuẩn nhất là cuối ngày khi bàn chân đã giãn nở tự nhiên sau khi đi lại. Đặt tờ giấy A4 sát chân tường phẳng, đi đôi tất bạn thường mang cùng giày. [NỘI DUNG TẠM]',
        'Đánh dấu điểm xa nhất của ngón chân dài nhất và đo khoảng cách từ mép giấy tới vạch đó bằng centimet (cm). So với bảng quy đổi tại trang chi tiết sản phẩm. [NỘI DUNG TẠM]',
        'Nếu chiều dài nằm giữa 2 size hoặc bạn có bàn chân bè ngang, nên chọn nhích lên 0.5–1 size để thoải mái khi vận động lâu. [NỘI DUNG TẠM]'
      ],
      bodyEn: [
        'Measure your feet in the evening when they are naturally slightly expanded. Place an A4 sheet flush against a wall and wear the socks you normally pair with athletic shoes. [PLACEHOLDER]',
        'Mark the tip of your longest toe and measure from the wall edge in centimeters. Match the result against our EU chart on any product page. [PLACEHOLDER]',
        'Between sizes or have wide feet? Sizing up slightly delivers better comfort during long sessions. [PLACEHOLDER]'
      ]
    },
    {
      slug: 've-sinh-sneaker-trang',
      category: 'care',
      categoryVi: 'Chăm sóc giày',
      categoryEn: 'Shoe Care',
      date: '2026-12-11',
      img: 'assets/images/shoe-sneaker.jpg',
      titleVi: 'Vệ sinh và bảo quản sneaker trắng luôn sắc nét',
      titleEn: 'Keeping minimalist white sneakers crisp season after season',
      excerptVi: 'Hướng dẫn ngắn gọn giúp giữ lớp da và lưới giày sạch bền qua nhiều mùa.',
      excerptEn: 'Quick care habits to preserve leather panels, mesh uppers, and bright midsoles.',
      bodyVi: [
        'Luôn tháo dây giày và lót giày trước khi vệ sinh. Dùng bàn chải lông mềm với nước ấm pha dung dịch tẩy rửa dịu nhẹ để không làm xơ bề mặt da hoặc lưới. [NỘI DUNG TẠM]',
        'Tránh phơi giày trực tiếp dưới nắng gắt vì nhiệt cao dễ làm ố vàng đế cao su và giòn keo. Hãy nhét giấy khô hút ẩm bên trong và để nơi thoáng gió. [NỘI DUNG TẠM]'
      ],
      bodyEn: [
        'Remove laces and insoles before cleaning. Use a soft-bristle brush with lukewarm water and mild soap to protect leather and mesh textures. [PLACEHOLDER]',
        'Avoid direct harsh sunlight when drying, as heat can yellow rubber midsoles and weaken adhesives. Stuff with dry paper towels in a shaded airy spot. [PLACEHOLDER]'
      ]
    },
    {
      slug: 'ra-mat-court-pulse-01',
      category: 'launch',
      categoryVi: 'Ra mắt mới',
      categoryEn: 'New Launch',
      date: '2026-12-05',
      img: 'assets/images/hero-stride.jpg',
      titleVi: 'Ra mắt STRIDE Court Series 2026: Nhẹ hơn, bám sân hơn',
      titleEn: 'Introducing STRIDE Court Series 2026: Lighter, sharper grip',
      excerptVi: 'Cập nhật bảng màu trắng–đen–cam đặc trưng cùng cấu trúc đệm đàn hồi thế hệ mới.',
      excerptEn: 'Featuring our signature white, black, and pulse orange palette with next-gen cushioning.',
      bodyVi: [
        'Dòng Court Series 2026 tập trung vào ngôn ngữ thiết kế sạch, loại bỏ chi tiết thừa để người chơi cảm nhận rõ sự chắc chắn và phản hồi mặt sân. [NỘI DUNG TẠM]',
        'Toàn bộ kích cỡ từ EU 38 đến EU 45 hiện có sẵn tại danh mục Bộ sưu tập để bạn trải nghiệm ngay. [NỘI DUNG TẠM]'
      ],
      bodyEn: [
        'The 2026 Court Series strips back unnecessary bulk so players feel crisp court feedback and locked-in stability. [PLACEHOLDER]',
        'Sizes EU 38 to EU 45 are now available to browse in the Collections catalog. [PLACEHOLDER]'
      ]
    }
  ];

  const INITIAL_ORDERS = [
    {
      code: 'STR-2026-1001',
      date: '2026-12-22',
      customer: 'Nguyễn Minh Quân [TẠM]',
      phone: '0900000001',
      email: 'demo@stride.vn',
      address: '123 Đường Mẫu, Q.1, TP.HCM [NỘI DUNG TẠM]',
      payment: 'COD',
      status: 'shipping',
      total: 2890000,
      items: [
        { id: 'stride-court-01', name: 'STRIDE Court Pulse 01', size: 42, color: 'white', qty: 1, price: 2890000 }
      ]
    },
    {
      code: 'STR-2026-1002',
      date: '2026-12-24',
      customer: 'Trần Thu Hà [TẠM]',
      phone: '0900000002',
      email: 'ha.demo@stride.vn',
      address: '45 Phố Mẫu, Cầu Giấy, Hà Nội [NỘI DUNG TẠM]',
      payment: 'VietQR',
      status: 'preparing',
      total: 4180000,
      items: [
        { id: 'stride-clean-low', name: 'STRIDE Clean Low Leather', size: 37, color: 'white', qty: 1, price: 1890000 },
        { id: 'stride-pace-aero', name: 'STRIDE Pace Aero Pro', size: 42, color: 'black', qty: 1, price: 2290000 }
      ]
    },
    {
      code: 'STR-2026-1003',
      date: '2026-12-19',
      customer: 'Lê Hoàng Nam [TẠM]',
      phone: '0900000003',
      email: 'nam.demo@stride.vn',
      address: '89 Đường Mẫu, Hải Châu, Đà Nẵng [NỘI DUNG TẠM]',
      payment: 'COD',
      status: 'delivered',
      total: 1190000,
      items: [
        { id: 'stride-spark-jr', name: 'STRIDE Spark Junior', size: 36, color: 'orange', qty: 1, price: 1190000 }
      ]
    }
  ];

  global.STRIDE_DATA = {
    SIZES,
    COLORS,
    COLLECTIONS,
    PRODUCTS,
    NEWS,
    INITIAL_ORDERS
  };
})(window);
