require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Blog = require('../models/Blog');
const Place = require('../models/Place');
const Comment = require('../models/Comment');
const Food = require('../models/Food');

const sampleUsers = [
  {
    name: 'Quản trị Đồng Tháp',
    email: 'admin@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'admin',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    bio: 'Lan toả tình yêu với miền đất sen hồng',
    location: 'Cao Lãnh, Đồng Tháp',
  },
  {
    name: 'Lan Sen',
    email: 'lan@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'user',
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80',
    bio: 'Travel blogger yêu ẩm thực miền Tây',
    location: 'Sa Đéc, Đồng Tháp',
    socials: {
      facebook: 'https://facebook.com/lansen',
      youtube: 'https://youtube.com/@lansen',
    },
  },
  {
    name: 'Minh Đức',
    email: 'minhduc@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'user',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Nhiếp ảnh gia đam mê thiên nhiên hoang dã',
    location: 'Tam Nông, Đồng Tháp',
    socials: {
      instagram: 'https://instagram.com/minhduc_photo',
    },
  },
  {
    name: 'Hương Sen',
    email: 'huongsen@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'user',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    bio: 'Chuyên gia ẩm thực địa phương, yêu thích nấu ăn với sen',
    location: 'Tháp Mười, Đồng Tháp',
  },
  {
    name: 'Văn Thành',
    email: 'vanthanh@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'user',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    bio: 'Hướng dẫn viên du lịch sinh thái, am hiểu văn hóa Đồng Tháp Mười',
    location: 'Cao Lãnh, Đồng Tháp',
  },
  {
    name: 'Thảo Linh',
    email: 'thaolinh@dongthap.vn',
    password: bcrypt.hashSync('Matkhau!23', 10),
    role: 'user',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80',
    bio: 'Content creator về du lịch bền vững và trải nghiệm địa phương',
    location: 'Sa Đéc, Đồng Tháp',
    socials: {
      tiktok: 'https://tiktok.com/@thaolinh_travel',
      youtube: 'https://youtube.com/@thaolinh',
    },
  },
];

const samplePlaces = [
  {
    name: 'Vườn Quốc Gia Tràm Chim',
    slug: 'vuon-quoc-gia-tram-chim',
    summary: 'Khu Ramsar thứ 4 của Việt Nam với đa dạng sinh học hiếm có.',
    description:
      'Tràm Chim tái hiện sinh cảnh tự nhiên của Đồng Tháp Mười với hệ sinh thái ngập nước phong phú. Du khách có thể len lỏi qua những cánh rừng tràm, ngắm sếu đầu đỏ, trải nghiệm mùa nước nổi và thưởng thức ẩm thực dân dã trên xuồng.',
    category: 'Sinh thái',
    district: 'Tam Nông',
    address: 'Ấp 4, xã Phú Hiệp, Tam Nông, Đồng Tháp',
    openHours: '06:00 - 17:00',
    ticketPrice: '150.000đ - 500.000đ tuỳ tuyến tham quan',
    bestTime: 'Tháng 12 - Tháng 4 (mùa khô - ngắm chim)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/9/95/Tr%C3%A0m_Chim%2C_TL843%2C_Tam_N%C3%B4ng_%C4%90%E1%BB%93ng_th%C3%A1p_-_panoramio.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31427.69891657099!2d105.534!3d10.7067',
    geo: { lat: 10.7067, lng: 105.534 },
    amenities: ['Trạm quan sát chim', 'Xuồng máy & tắc ráng', 'Ẩm thực địa phương'],
    experiences: [
      'Ngắm sếu đầu đỏ vào mùa khô',
      'Đi xuồng giữa đồng sen, súng',
      'Dự tour bình minh trên Tràm Chim',
    ],
    contact: {
      phone: '0277 3827 436',
      website: 'https://tramchim.vn',
    },
  },
  {
    name: 'Làng Hoa Sa Đéc',
    slug: 'lang-hoa-sa-dec',
    summary: 'Làng hoa lớn nhất miền Tây với hơn 2.000 chủng loại.',
    description:
      'Sa Đéc quanh năm khoe sắc với những giàn hoa được chăm sóc công phu trên giàn cao để tránh lũ. Không gian làng hoa kết hợp làng cổ Huỳnh Thủy Lê, bến Ninh Kiều, tạo nên tuyến tham quan hấp dẫn cho du khách yêu nhiếp ảnh.',
    category: 'Làng nghề',
    district: 'Sa Đéc',
    address: 'Phường Tân Quy Đông, TP. Sa Đéc, Đồng Tháp',
    openHours: '07:00 - 18:00',
    ticketPrice: '40.000đ - 70.000đ tuỳ điểm check-in',
    bestTime: 'Tháng 12 - tháng 2 (trước Tết Nguyên Đán)',
    heroImage:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1459664018906-085c36f472af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1459664190201-58a6818a1d5d?auto=format&fit=crop&w=1000&q=80',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62719.455!2d105.731!3d10.2905',
    geo: { lat: 10.2905, lng: 105.7455 },
    amenities: ['Vườn hoa nghệ thuật', 'Quán cà phê sân vườn', 'Thuê áo dài, xuồng'],
    experiences: [
      'Đi xe đạp xuyên làng hoa',
      'Workshop cắm hoa cùng nghệ nhân',
      'Thưởng thức hủ tiếu Sa Đéc chuẩn vị',
    ],
    contact: {
      phone: '0277 3861 188',
      website: 'https://dulich.dongthap.gov.vn',
    },
  },
  {
    name: 'Khu Di Tích Xẻo Quýt',
    slug: 'khu-di-tich-xeo-quyt',
    summary: 'Chiến khu Xẻo Quýt với hệ thống rừng tràm nguyên sinh và dấu tích kháng chiến.',
    description:
      'Xẻo Quýt là điểm kết hợp giữa lịch sử và trải nghiệm sinh thái. Du khách có thể nghe kể chuyện chiến khu, chèo xuồng len lỏi qua các con rạch dày đặc bèo, thưởng thức ẩm thực nông dân và đạp xe giữa rừng tràm.',
    category: 'Lịch sử',
    district: 'Cao Lãnh',
    address: 'Ấp 4, xã Mỹ Hiệp, huyện Cao Lãnh, Đồng Tháp',
    openHours: '07:00 - 17:30',
    ticketPrice: '50.000đ - 150.000đ tuỳ dịch vụ',
    bestTime: 'Quanh năm, đẹp nhất mùa nước nổi',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/e/ea/X%E1%BA%BBo_qu%C3%BDt.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/8/82/Xeo_quyt.jpg',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31444.0128!2d105.758!3d10.481',
    geo: { lat: 10.481, lng: 105.758 },
    amenities: ['Xe đạp địa hình', 'Nhà hàng lá sen', 'Thuyền chèo tay'],
    experiences: [
      'Nghe thuyết minh chiến khu',
      'Hái sen và nấu ăn cùng người bản địa',
      'Chụp ảnh trong không gian retro',
    ],
    contact: {
      phone: '0277 3890 620',
    },
  },
  {
    name: 'Đồng Sen Tháp Mười',
    slug: 'dong-sen-thap-muoi',
    summary: 'Cánh đồng sen bát ngát với dịch vụ trải nghiệm dân dã.',
    description:
      'Đồng sen thuộc huyện Tháp Mười nổi tiếng với slogan "Thuần khiết như hồn sen" của tỉnh. Du khách có thể chèo xuồng hái sen, thưởng thức trà sen, đặc sản chuột đồng, cá linh và đón bình minh trên cánh đồng sen rộng lớn.',
    category: 'Sinh thái',
    district: 'Tháp Mười',
    address: 'Xã Mỹ Hoà, huyện Tháp Mười, Đồng Tháp',
    openHours: '05:30 - 18:30',
    ticketPrice: '30.000đ vé vào cổng, dịch vụ xuồng từ 150.000đ',
    bestTime: 'Tháng 5 - tháng 8 (mùa sen nở)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/5/56/Lotus_Island.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/5/56/Lotus_Island.jpg',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31452.724!2d105.851!3d10.392',
    geo: { lat: 10.392, lng: 105.851 },
    amenities: ['Nhà chờ trên mặt nước', 'Dịch vụ áo bà ba, khăn rằn', 'Ẩm thực sen'],
    experiences: [
      'Chèo xuồng hái gương sen',
      'Chụp ảnh với cầu tre chữ S',
      'Thưởng thức trà hạt sen, xôi sen',
    ],
    contact: {
      phone: '0916 111 222',
      facebook: 'https://www.facebook.com/dongsenthapmuoi',
    },
  },
  {
    name: 'Nhà Cổ Huỳnh Thủy Lê',
    slug: 'nha-co-huynh-thuy-le',
    summary: 'Ngôi nhà cổ trăm tuổi gắn liền với tiểu thuyết "Người tình" của Marguerite Duras.',
    description:
      'Nhà cổ Huỳnh Thủy Lê là biểu tượng văn hóa Pháp - Việt tại Sa Đéc. Ngôi nhà được xây dựng năm 1895, kết hợp kiến trúc Pháp và Trung Hoa. Đây là nơi diễn ra mối tình lịch sử giữa chủ nhân và nữ văn sĩ Pháp Marguerite Duras, được kể lại trong tiểu thuyết "Người tình" nổi tiếng.',
    category: 'Lịch sử',
    district: 'Sa Đéc',
    address: '255A Nguyễn Huệ, Phường 2, TP. Sa Đéc, Đồng Tháp',
    openHours: '07:00 - 17:00',
    ticketPrice: '30.000đ/người',
    bestTime: 'Quanh năm, tránh giờ nắng gắt',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/a/a2/Home_of_Huynh_Thuy_Le.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/a/a2/Home_of_Huynh_Thuy_Le.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/8/81/La_maison_de_Huynh_Thuy_Le_%28Sa_Dec%2C_Vietnam%29_%286663002673%29.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.123!2d105.7455!3d10.2905',
    geo: { lat: 10.2905, lng: 105.7455 },
    amenities: ['Thuyết minh audio', 'Quầy lưu niệm', 'Khu vực chụp ảnh'],
    experiences: [
      'Tham quan kiến trúc cổ Pháp - Việt',
      'Tìm hiểu câu chuyện "Người tình"',
      'Chụp ảnh với không gian retro',
    ],
    contact: {
      phone: '0277 3861 188',
      website: 'https://dulich.dongthap.gov.vn',
    },
  },
  {
    name: 'Chợ Nổi Cái Bè',
    slug: 'cho-noi-cai-be',
    summary: 'Chợ nổi trên sông Tiền, nơi giao thương sầm uất của vùng Đồng Tháp Mười.',
    description:
      'Chợ nổi Cái Bè là một trong những chợ nổi lớn nhất miền Tây, hoạt động từ sáng sớm đến trưa. Du khách có thể đi xuồng máy tham quan, mua trái cây tươi, thưởng thức hủ tiếu, bún riêu trên ghe và trải nghiệm văn hóa sông nước độc đáo.',
    category: 'Trải nghiệm sen',
    district: 'Cao Lãnh',
    address: 'Xã Cái Bè, huyện Cao Lãnh, Đồng Tháp',
    openHours: '05:00 - 12:00',
    ticketPrice: 'Miễn phí, thuê xuồng 100.000đ - 200.000đ',
    bestTime: 'Sáng sớm 5h - 8h (nhộn nhịp nhất)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/c/cb/Vietnam_08_-_111_-_Cai_Be_floating_market_%283185885502%29.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/c/cb/Vietnam_08_-_111_-_Cai_Be_floating_market_%283185885502%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/3/30/Vietnam_08_-_121_-_Cai_Be_floating_market_%283185902412%29.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31444.0128!2d105.758!3d10.481',
    geo: { lat: 10.481, lng: 105.758 },
    amenities: ['Bến xuồng', 'Quầy hàng nổi', 'Nhà vệ sinh công cộng'],
    experiences: [
      'Mua sắm trên ghe',
      'Thưởng thức ẩm thực sông nước',
      'Chụp ảnh với cột buồm đặc trưng',
    ],
    contact: {
      phone: '0912 345 678',
    },
  },
  {
    name: 'Làng Chiếu Định Yên',
    slug: 'lang-chieu-dinh-yen',
    summary: 'Làng nghề dệt chiếu truyền thống hơn 100 năm tuổi.',
    description:
      'Làng chiếu Định Yên nổi tiếng với nghề dệt chiếu từ cây lác. Du khách có thể tham quan quy trình làm chiếu thủ công, mua sản phẩm địa phương và trải nghiệm dệt chiếu cùng nghệ nhân. Làng còn có nhiều điểm check-in với những bức tường chiếu nghệ thuật.',
    category: 'Làng nghề',
    district: 'Lấp Vò',
    address: 'Xã Định Yên, huyện Lấp Vò, Đồng Tháp',
    openHours: '07:00 - 17:00',
    ticketPrice: 'Miễn phí tham quan, mua chiếu từ 150.000đ',
    bestTime: 'Quanh năm, đẹp nhất mùa khô',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/5/57/Sedge_mat_manufacture_02.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/5/57/Sedge_mat_manufacture_02.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/0/06/Sedge_mat_manufacture_03.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31444.0128!2d105.758!3d10.481',
    geo: { lat: 10.481, lng: 105.758 },
    amenities: ['Xưởng dệt mở cửa', 'Quầy bán chiếu', 'Khu vực workshop'],
    experiences: [
      'Học dệt chiếu cùng nghệ nhân',
      'Mua chiếu thủ công làm quà',
      'Chụp ảnh với tường chiếu nghệ thuật',
    ],
    contact: {
      phone: '0277 3890 620',
    },
  },
  {
    name: 'Khu Du Lịch Gáo Giồng',
    slug: 'khu-du-lich-gao-giong',
    summary: 'Khu sinh thái ngập nước với hệ thống đài quan sát chim độc đáo.',
    description:
      'Gáo Giồng là khu du lịch sinh thái nổi tiếng với hệ thống đài quan sát chim cao 18m, cho phép du khách ngắm toàn cảnh rừng tràm và các loài chim nước. Nơi đây có dịch vụ chèo xuồng ba lá, thưởng thức ẩm thực địa phương và trải nghiệm đêm nghe thú hoang.',
    category: 'Sinh thái',
    district: 'Cao Lãnh',
    address: 'Xã Gáo Giồng, huyện Cao Lãnh, Đồng Tháp',
    openHours: '06:00 - 18:00',
    ticketPrice: '100.000đ - 300.000đ tuỳ tour',
    bestTime: 'Tháng 12 - tháng 4 (mùa khô, nhiều chim)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/7/7d/KDLST_Gao_Giong.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/7/7d/KDLST_Gao_Giong.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31444.0128!2d105.758!3d10.481',
    geo: { lat: 10.481, lng: 105.758 },
    amenities: ['Đài quan sát chim', 'Xuồng ba lá', 'Nhà hàng sinh thái'],
    experiences: [
      'Leo đài quan sát ngắm chim',
      'Chèo xuồng ba lá giữa rừng tràm',
      'Tour đêm nghe thú hoang',
    ],
    contact: {
      phone: '0277 3890 620',
      website: 'https://dulich.dongthap.gov.vn',
    },
  },
  {
    name: 'Chùa Kiến An Cung',
    slug: 'chua-kien-an-cung',
    summary: 'Ngôi chùa cổ kiến trúc Trung Hoa độc đáo tại Sa Đéc.',
    description:
      'Chùa Kiến An Cung được xây dựng năm 1924, là công trình kiến trúc Trung Hoa đẹp nhất miền Tây. Chùa có mái ngói lưu ly xanh, tượng gốm sứ tinh xảo và không gian tâm linh thanh tịnh. Đây là điểm đến không thể bỏ qua khi tham quan Sa Đéc.',
    category: 'Lịch sử',
    district: 'Sa Đéc',
    address: 'Phường 2, TP. Sa Đéc, Đồng Tháp',
    openHours: '06:00 - 18:00',
    ticketPrice: 'Miễn phí',
    bestTime: 'Quanh năm, đẹp nhất sáng sớm',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/d/d4/Ki%E1%BA%BFn_An_Cung_1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/d/d4/Ki%E1%BA%BFn_An_Cung_1.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/b/b5/Ki%E1%BA%BFn_An_Cung_3.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.123!2d105.7455!3d10.2905',
    geo: { lat: 10.2905, lng: 105.7455 },
    amenities: ['Khu vực thắp hương', 'Quầy lưu niệm', 'Bãi đậu xe'],
    experiences: [
      'Tham quan kiến trúc cổ',
      'Cầu nguyện và thắp hương',
      'Chụp ảnh với kiến trúc độc đáo',
    ],
    contact: {
      phone: '0277 3861 188',
    },
  },
  {
    name: 'Vườn Xoài Cát Chu Cao Lãnh',
    slug: 'vuon-xoai-cat-chu-cao-lanh',
    summary: 'Vườn xoài đặc sản với dịch vụ hái trái cây tươi.',
    description:
      'Xoài cát chu Cao Lãnh là đặc sản nổi tiếng của Đồng Tháp. Du khách có thể tham quan vườn xoài, hái trái cây tươi, thưởng thức xoài tại vườn và mua quà về nhà. Vườn còn có dịch vụ ăn uống với các món từ xoài như gỏi xoài, sinh tố xoài.',
    category: 'Trải nghiệm sen',
    district: 'Cao Lãnh',
    address: 'Xã Mỹ Thọ, huyện Cao Lãnh, Đồng Tháp',
    openHours: '07:00 - 17:00',
    ticketPrice: '50.000đ vé vào cổng, xoài từ 40.000đ/kg',
    bestTime: 'Tháng 3 - tháng 5 (mùa xoài chín)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/3/3b/Mango%26Pineapple1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/3/3b/Mango%26Pineapple1.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/3/3b/Mango%26Pineapple1.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31444.0128!2d105.758!3d10.481',
    geo: { lat: 10.481, lng: 105.758 },
    amenities: ['Khu vực hái xoài', 'Quầy bán trái cây', 'Nhà hàng vườn'],
    experiences: [
      'Hái xoài tươi tại vườn',
      'Thưởng thức xoài cát chu',
      'Mua quà đặc sản địa phương',
    ],
    contact: {
      phone: '0912 345 678',
    },
  },
  {
    name: 'Làng Bánh Phồng Tôm Sa Giang',
    slug: 'lang-banh-phong-tom-sa-giang',
    summary: 'Làng nghề làm bánh phồng tôm nổi tiếng miền Tây.',
    description:
      'Làng bánh phồng tôm Sa Giang là điểm đến không thể bỏ qua cho du khách yêu ẩm thực. Du khách có thể tham quan quy trình làm bánh thủ công, tham gia workshop làm bánh và mua sản phẩm tươi ngon về làm quà. Bánh phồng tôm Sa Giang nổi tiếng với độ giòn, thơm và vị đậm đà.',
    category: 'Làng nghề',
    district: 'Sa Đéc',
    address: 'Xã Tân Phú Đông, TP. Sa Đéc, Đồng Tháp',
    openHours: '07:00 - 17:00',
    ticketPrice: 'Miễn phí tham quan, bánh từ 80.000đ/kg',
    bestTime: 'Quanh năm',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/8/8a/Prawn_Cracker_with_Black_Pepper.jpg',
    ],
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.123!2d105.7455!3d10.2905',
    geo: { lat: 10.2905, lng: 105.7455 },
    amenities: ['Xưởng làm bánh', 'Quầy bán sản phẩm', 'Khu vực workshop'],
    experiences: [
      'Học làm bánh phồng tôm',
      'Thưởng thức bánh nóng giòn',
      'Mua quà đặc sản địa phương',
    ],
    contact: {
      phone: '0277 3861 188',
    },
  },
];

const sampleBlogs = [
  {
    title: 'Tràm Chim mùa sếu về',
    slug: 'tram-chim-mua-seu-ve',
    excerpt:
      'Theo chân hướng dẫn viên địa phương khám phá Tràm Chim – kho báu thiên nhiên của Đồng Tháp Mười.',
    content: `### Bình minh trên cánh đồng năng

Chiếc tắc ráng rời bến lúc 5h sáng đưa chúng tôi vào sâu trong rừng tràm. Mặt trời hé lên, hàng nghìn chú chim vút bay. Tràm Chim là một trong số ít nơi còn ghi nhận sếu đầu đỏ và hơn 233 loài chim nước khác.

- Lộ trình 1: Trung tâm đón khách – Đài quan sát – Đồng sen 3A.
- Lộ trình 2: Đêm nghe thú hoang, câu cá, thưởng thức đờn ca tài tử.

> Mẹo nhỏ: đặt tour bình minh trước 1 ngày, mang ống nhòm và chống muỗi.

#### Ẩm thực đề cử
Cá lóc nướng cuốn lá sen non, lẩu cá linh bông điên điển, cơm lá sen.`,
    tags: ['Tràm Chim', 'Sinh thái', 'Mùa nước nổi'],
    thumbnail:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    status: 'published',
    publishedAt: new Date('2024-08-01'),
    readingTime: 7,
    featured: true,
    seo: {
      title: 'Kinh nghiệm khám phá Tràm Chim mùa sếu về',
      description: 'Gợi ý lịch trình, trải nghiệm chim nước và ẩm thực vùng Tràm Chim, Đồng Tháp.',
    },
  },
  {
    title: 'Làng hoa Sa Đéc – thiên đường màu sắc',
    slug: 'lang-hoa-sa-dec-thien-duong-mau-sac',
    excerpt:
      'Check-in Sa Đéc với những khung hình rực rỡ giữa hàng ngàn giỏ hoa đang vào vụ Tết.',
    content: `Sa Đéc không chỉ có hoa. Người dân còn mở workshop cắm hoa, lớp làm bánh phồng tôm và tour xe điện qua nhà cổ. Đặc biệt, khi hoàng hôn buông, ánh đèn vàng trong làng nghề tạo nên khung cảnh cổ tích.

### Mùa hoa nở rộ

Tháng 12 đến tháng 2 là thời điểm đẹp nhất để tham quan làng hoa. Hàng ngàn giỏ hoa cúc, hoa vạn thọ, hoa cẩm chướng khoe sắc dưới ánh nắng vàng.

### Điểm check-in không thể bỏ qua

- Cầu treo băng qua kênh hoa
- Nhà cổ Huỳnh Thủy Lê
- Con đường hoa dài 2km

### Ẩm thực địa phương

Đừng quên thử hủ tiếu Sa Đéc tại chợ, bánh phồng tôm nóng giòn và cà phê sân vườn giữa hoa.`,
    tags: ['Sa Đéc', 'Check-in', 'Làng nghề'],
    thumbnail:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1459664190201-58a6818a1d5d?auto=format&fit=crop&w=1200&q=80',
    status: 'published',
    publishedAt: new Date('2024-09-12'),
    readingTime: 5,
    featured: true,
    seo: {
      title: 'Gợi ý chụp ảnh ở Làng hoa Sa Đéc',
      description: 'Lịch nở hoa, điểm thưởng thức ẩm thực và hoạt động trải nghiệm tại Sa Đéc.',
    },
  },
  {
    title: 'Ẩm thực Đồng Tháp cho người mới',
    slug: 'am-thuc-dong-thap-cho-nguoi-moi',
    excerpt:
      'Hủ tiếu Sa Đéc, vịt tiềm bông súng, bún cá và những món ăn tròn vị sen hồng.',
    content: `Ẩm thực Đồng Tháp mang sự trong trẻo như câu slogan "Thuần khiết như hồn sen". Nước lèo trong, vị thanh mà đậm đà. Hãy thử:

1. **Hủ tiếu Sa Đéc**: sợi to mềm, nước xương thanh, ăn cùng thịt ba rọi, lòng heo.
2. **Vịt tiềm hạt sen**: vịt thả đồng hầm cùng hạt sen, thuốc bắc, ăn kèm bún.
3. **Bún cá rô đồng**: vàng ruộm, ăn với rau rừng.

Đừng quên mua quà: bánh phồng tôm Sa Giang, nem Lai Vung, xoài cát chu Cao Lãnh.`,
    tags: ['Ẩm thực', 'Đặc sản', 'Review quán ngon'],
    thumbnail:
      'https://images.unsplash.com/photo-1447078806655-40579c2520d6?auto=format&fit=crop&w=900&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    status: 'published',
    publishedAt: new Date('2024-10-05'),
    readingTime: 6,
    seo: {
      title: 'Ăn gì ở Đồng Tháp',
      description: 'Bộ cẩm nang món ngon Đồng Tháp kèm gợi ý địa chỉ uy tín.',
    },
  },
  {
    title: 'Nhà cổ Huỳnh Thủy Lê và câu chuyện "Người tình"',
    slug: 'nha-co-huynh-thuy-le-nguoi-tinh',
    excerpt:
      'Khám phá ngôi nhà cổ trăm tuổi nơi diễn ra mối tình lịch sử giữa chủ nhân và nữ văn sĩ Pháp Marguerite Duras.',
    content: `### Lịch sử ngôi nhà

Nhà cổ Huỳnh Thủy Lê được xây dựng năm 1895, là sự kết hợp độc đáo giữa kiến trúc Pháp và Trung Hoa. Ngôi nhà có 3 tầng với mái ngói âm dương, cửa sổ vòm kiểu Pháp và nội thất gỗ quý.

### Câu chuyện "Người tình"

Đây là nơi diễn ra mối tình giữa Huỳnh Thủy Lê và Marguerite Duras, được kể lại trong tiểu thuyết "Người tình" (L'Amant) nổi tiếng. Cuốn sách đã được chuyển thể thành phim và đoạt giải César.

### Kiến trúc độc đáo

- Mặt tiền kiến trúc Pháp với cửa sổ vòm
- Nội thất gỗ quý kiểu Trung Hoa
- Sân vườn với cây cảnh trăm tuổi

### Thông tin tham quan

Nhà cổ mở cửa hàng ngày từ 7h - 17h, giá vé 30.000đ/người. Có thuyết minh audio bằng tiếng Việt, Anh và Pháp.`,
    tags: ['Lịch sử', 'Sa Đéc', 'Văn hóa'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/a/a2/Home_of_Huynh_Thuy_Le.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/8/81/La_maison_de_Huynh_Thuy_Le_%28Sa_Dec%2C_Vietnam%29_%286663002673%29.jpg',
    status: 'published',
    publishedAt: new Date('2024-07-15'),
    readingTime: 8,
    seo: {
      title: 'Nhà cổ Huỳnh Thủy Lê - Điểm đến văn hóa Sa Đéc',
      description: 'Tham quan ngôi nhà cổ trăm tuổi và tìm hiểu câu chuyện "Người tình" nổi tiếng.',
    },
  },
  {
    title: 'Mùa nước nổi Đồng Tháp - Trải nghiệm độc đáo',
    slug: 'mua-nuoc-noi-dong-thap',
    excerpt:
      'Khám phá mùa nước nổi từ tháng 8 đến tháng 11, khi cả vùng Đồng Tháp Mười ngập trong nước và tràn ngập cá tôm.',
    content: `### Mùa nước nổi là gì?

Từ tháng 8 đến tháng 11, nước từ sông Mekong dâng cao, làm ngập đồng ruộng và tạo nên hệ sinh thái ngập nước độc đáo. Đây là thời điểm lý tưởng để trải nghiệm văn hóa sông nước miền Tây.

### Hoạt động không thể bỏ qua

1. **Chèo xuồng hái bông điên điển**: Bông điên điển nở vàng rực vào mùa nước nổi
2. **Câu cá linh**: Cá linh từ Biển Hồ về theo nước lũ
3. **Thưởng thức ẩm thực mùa nước nổi**: Lẩu cá linh, canh chua bông điên điển, cá lóc nướng trui

### Địa điểm tham quan

- Tràm Chim: Ngắm chim di cư và hệ sinh thái ngập nước
- Xẻo Quýt: Chèo xuồng len lỏi qua rừng tràm
- Đồng sen Tháp Mười: Sen nở rộ trong mùa nước nổi

### Lưu ý khi đi

- Mang theo áo mưa và giày chống nước
- Đặt tour trước để tránh hết chỗ
- Thời điểm đẹp nhất: sáng sớm 5h - 8h`,
    tags: ['Mùa nước nổi', 'Sinh thái', 'Trải nghiệm'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/8/82/Xeo_quyt.jpg',
    status: 'published',
    publishedAt: new Date('2024-09-20'),
    readingTime: 9,
    seo: {
      title: 'Mùa nước nổi Đồng Tháp - Hướng dẫn chi tiết',
      description: 'Khám phá mùa nước nổi Đồng Tháp với các hoạt động và địa điểm tham quan độc đáo.',
    },
  },
  {
    title: 'Làng chiếu Định Yên - Nghề truyền thống trăm năm',
    slug: 'lang-chieu-dinh-yen',
    excerpt:
      'Tham quan làng nghề dệt chiếu hơn 100 năm tuổi và học cách làm chiếu thủ công từ cây lác.',
    content: `### Lịch sử làng nghề

Làng chiếu Định Yên có lịch sử hơn 100 năm, nổi tiếng với nghề dệt chiếu từ cây lác. Chiếu Định Yên được biết đến với độ bền, đẹp và tinh xảo.

### Quy trình làm chiếu

1. **Thu hoạch lác**: Cây lác được thu hoạch vào mùa khô
2. **Phơi khô**: Lác được phơi nắng cho khô
3. **Nhuộm màu**: Lác được nhuộm các màu sắc khác nhau
4. **Dệt chiếu**: Nghệ nhân dệt chiếu bằng tay trên khung dệt

### Trải nghiệm cho du khách

- Tham quan xưởng dệt mở cửa
- Học dệt chiếu cùng nghệ nhân
- Mua chiếu thủ công làm quà
- Chụp ảnh với tường chiếu nghệ thuật

### Mua sắm

Chiếu Định Yên có giá từ 150.000đ - 500.000đ tùy kích thước và hoa văn. Du khách có thể mua trực tiếp tại làng hoặc đặt hàng online.`,
    tags: ['Làng nghề', 'Văn hóa', 'Thủ công'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/5/57/Sedge_mat_manufacture_02.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/0/06/Sedge_mat_manufacture_03.jpg',
    status: 'published',
    publishedAt: new Date('2024-08-25'),
    readingTime: 6,
    seo: {
      title: 'Làng chiếu Định Yên - Nghề truyền thống Đồng Tháp',
      description: 'Tham quan làng nghề dệt chiếu và học cách làm chiếu thủ công từ cây lác.',
    },
  },
  {
    title: 'Chợ nổi Cái Bè - Trải nghiệm văn hóa sông nước',
    slug: 'cho-noi-cai-be',
    excerpt:
      'Khám phá chợ nổi trên sông Tiền, nơi giao thương sầm uất và trải nghiệm văn hóa sông nước độc đáo.',
    content: `### Chợ nổi là gì?

Chợ nổi Cái Bè là một trong những chợ nổi lớn nhất miền Tây, hoạt động từ sáng sớm đến trưa trên sông Tiền. Du khách có thể đi xuồng máy tham quan, mua sắm và thưởng thức ẩm thực trên ghe.

### Thời gian hoạt động

Chợ nổi hoạt động từ 5h sáng đến 12h trưa, nhộn nhịp nhất vào khoảng 6h - 8h sáng.

### Hoạt động tham quan

1. **Đi xuồng máy**: Thuê xuồng máy để tham quan chợ nổi (100.000đ - 200.000đ)
2. **Mua sắm**: Mua trái cây tươi, rau củ, đặc sản địa phương
3. **Ẩm thực**: Thưởng thức hủ tiếu, bún riêu trên ghe
4. **Chụp ảnh**: Chụp ảnh với cột buồm đặc trưng của chợ nổi

### Mẹo tham quan

- Đến sớm để tránh đông và có nhiều lựa chọn
- Mang theo tiền mặt vì nhiều ghe không có máy POS
- Mặc quần áo thoải mái và mang theo áo mưa`,
    tags: ['Văn hóa', 'Trải nghiệm', 'Ẩm thực'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/c/cb/Vietnam_08_-_111_-_Cai_Be_floating_market_%283185885502%29.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/3/30/Vietnam_08_-_121_-_Cai_Be_floating_market_%283185902412%29.jpg',
    status: 'published',
    publishedAt: new Date('2024-10-10'),
    readingTime: 7,
    seo: {
      title: 'Chợ nổi Cái Bè - Hướng dẫn tham quan',
      description: 'Khám phá chợ nổi trên sông Tiền và trải nghiệm văn hóa sông nước miền Tây.',
    },
  },
  {
    title: 'Xoài cát chu Cao Lãnh - Đặc sản trái cây miền Tây',
    slug: 'xoai-cat-chu-cao-lanh',
    excerpt:
      'Khám phá vườn xoài cát chu nổi tiếng và trải nghiệm hái trái cây tươi tại vườn.',
    content: `### Xoài cát chu là gì?

Xoài cát chu Cao Lãnh là giống xoài đặc sản của Đồng Tháp, có vị ngọt thanh, thịt mềm và hương thơm đặc trưng. Xoài được trồng trên đất phù sa màu mỡ ven sông Tiền.

### Mùa thu hoạch

Xoài cát chu chín rộ từ tháng 3 đến tháng 5, đây là thời điểm lý tưởng để tham quan vườn và hái trái cây tươi.

### Trải nghiệm tại vườn

- **Tham quan vườn**: Đi bộ hoặc đi xe đạp trong vườn xoài
- **Hái xoài**: Tự tay hái những trái xoài chín vàng
- **Thưởng thức**: Ăn xoài tươi tại vườn
- **Mua quà**: Mua xoài về làm quà (từ 40.000đ/kg)

### Ẩm thực từ xoài

- Gỏi xoài tôm thịt
- Sinh tố xoài
- Xoài lắc muối ớt
- Mứt xoài

### Địa chỉ tham quan

Vườn xoài tại xã Mỹ Thọ, huyện Cao Lãnh, mở cửa từ 7h - 17h hàng ngày.`,
    tags: ['Đặc sản', 'Trải nghiệm', 'Ẩm thực'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/3/3b/Mango%26Pineapple1.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/3/3b/Mango%26Pineapple1.jpg',
    status: 'published',
    publishedAt: new Date('2024-04-15'),
    readingTime: 5,
    seo: {
      title: 'Xoài cát chu Cao Lãnh - Đặc sản Đồng Tháp',
      description: 'Khám phá vườn xoài cát chu và trải nghiệm hái trái cây tươi tại vườn.',
    },
  },
  {
    title: 'Bánh phồng tôm Sa Giang - Đặc sản làng nghề',
    slug: 'banh-phong-tom-sa-giang',
    excerpt:
      'Tham quan làng nghề làm bánh phồng tôm nổi tiếng và học cách làm bánh thủ công.',
    content: `### Làng nghề bánh phồng tôm

Làng bánh phồng tôm Sa Giang nổi tiếng với nghề làm bánh thủ công hơn 50 năm. Bánh phồng tôm Sa Giang được biết đến với độ giòn, thơm và vị đậm đà.

### Quy trình làm bánh

1. **Chọn tôm**: Tôm tươi được chọn lựa kỹ càng
2. **Xay nhuyễn**: Tôm được xay nhuyễn cùng bột
3. **Cán bánh**: Bánh được cán mỏng bằng tay
4. **Phơi khô**: Bánh được phơi nắng cho khô
5. **Nướng bánh**: Bánh được nướng trên than củi

### Trải nghiệm cho du khách

- Tham quan xưởng làm bánh
- Học làm bánh phồng tôm
- Thưởng thức bánh nóng giòn
- Mua quà đặc sản (từ 80.000đ/kg)

### Địa chỉ

Làng bánh phồng tôm tại xã Tân Phú Đông, TP. Sa Đéc, mở cửa từ 7h - 17h hàng ngày.`,
    tags: ['Làng nghề', 'Đặc sản', 'Ẩm thực'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/8/8a/Prawn_Cracker_with_Black_Pepper.jpg',
    status: 'published',
    publishedAt: new Date('2024-11-01'),
    readingTime: 6,
    seo: {
      title: 'Bánh phồng tôm Sa Giang - Đặc sản làng nghề',
      description: 'Tham quan làng nghề làm bánh phồng tôm và học cách làm bánh thủ công.',
    },
  },
  {
    title: 'Khu du lịch Gáo Giồng - Đài quan sát chim độc đáo',
    slug: 'khu-du-lich-gao-giong',
    excerpt:
      'Khám phá khu sinh thái với đài quan sát chim cao 18m và trải nghiệm chèo xuồng ba lá giữa rừng tràm.',
    content: `### Đài quan sát chim

Gáo Giồng nổi tiếng với đài quan sát chim cao 18m, cho phép du khách ngắm toàn cảnh rừng tràm và các loài chim nước. Đài được xây dựng bằng tre, hòa hợp với thiên nhiên.

### Hệ sinh thái

Khu du lịch có hệ sinh thái ngập nước phong phú với nhiều loài chim, cá và thực vật đặc trưng của Đồng Tháp Mười.

### Hoạt động tham quan

1. **Leo đài quan sát**: Ngắm toàn cảnh rừng tràm từ độ cao 18m
2. **Chèo xuồng ba lá**: Len lỏi qua các con rạch trong rừng tràm
3. **Tour đêm nghe thú hoang**: Trải nghiệm đêm trong rừng
4. **Ẩm thực sinh thái**: Thưởng thức các món ăn địa phương

### Thời gian tham quan

Khu du lịch mở cửa từ 6h - 18h hàng ngày. Thời điểm đẹp nhất là sáng sớm (6h - 8h) khi chim hoạt động nhiều nhất.`,
    tags: ['Sinh thái', 'Trải nghiệm', 'Chim'],
    thumbnail:
      'https://upload.wikimedia.org/wikipedia/commons/7/7d/KDLST_Gao_Giong.jpg',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/7/7c/Tr%C3%A0m_Chim%2C_Tam_N%C3%B4ng%2C_%C4%90%E1%BB%93ng_Th%C3%A1p%2C_Vietnam_-_panoramio.jpg',
    status: 'published',
    publishedAt: new Date('2024-08-30'),
    readingTime: 7,
    seo: {
      title: 'Khu du lịch Gáo Giồng - Đài quan sát chim',
      description: 'Khám phá khu sinh thái với đài quan sát chim và trải nghiệm chèo xuồng ba lá.',
    },
  },
];

const sampleFoods = [
  {
    name: 'Hủ tiếu Sa Đéc',
    slug: 'hu-tieu-sa-dec',
    description:
      'Hủ tiếu Sa Đéc nổi tiếng với sợi hủ tiếu to, mềm dai và nước lèo trong, thanh ngọt từ xương heo hầm kỹ. Món ăn được ăn kèm với thịt ba rọi, lòng heo, tôm, chả cá và rau sống tươi ngon.',
    summary: 'Món hủ tiếu đặc trưng của Sa Đéc với sợi to mềm và nước lèo thanh ngọt.',
    category: 'món chính',
    priceRange: 'giá rẻ',
    location: 'Chợ Sa Đéc, các quán hủ tiếu ven đường',
    specialty: 'Đặc sản Sa Đéc',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/H%E1%BB%A7_ti%E1%BA%BFu_h%E1%BA%A3i_s%E1%BA%A3n_kh%C3%B4_h%C3%A0_ti%C3%AAn.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/H%E1%BB%A7_ti%E1%BA%BFu_h%E1%BA%A3i_s%E1%BA%A3n_kh%C3%B4_h%C3%A0_ti%C3%AAn.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/6/6e/H%E1%BB%A7_ti%E1%BA%BFu_h%E1%BA%A3i_s%E1%BA%A3n_kh%C3%B4_h%C3%A0_ti%C3%AAn.jpg',
      'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Sợi hủ tiếu Sa Đéc',
      'Xương heo',
      'Thịt ba rọi',
      'Lòng heo',
      'Tôm tươi',
      'Chả cá',
      'Rau sống',
      'Hành lá',
      'Ngò gai',
    ],
    cookingMethod:
      'Nước lèo được hầm từ xương heo trong nhiều giờ cho đến khi trong và ngọt. Sợi hủ tiếu được luộc chín vừa, không quá mềm. Thịt và lòng được luộc riêng, cắt miếng vừa ăn. Khi ăn, cho hủ tiếu vào tô, thêm thịt, lòng, tôm, chả cá và chan nước lèo nóng.',
    servingSize: '1 tô',
    nutritionInfo: {
      calories: 450,
      protein: 25,
      carbs: 50,
      fat: 12,
    },
    tags: ['hủ tiếu', 'sa đéc', 'món chính', 'đặc sản'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Vịt tiềm hạt sen',
    slug: 'vit-tiem-hat-sen',
    description:
      'Vịt thả đồng được hầm cùng hạt sen tươi, thuốc bắc và các loại gia vị đặc trưng. Món ăn có vị ngọt thanh từ sen, mùi thơm của thuốc bắc và thịt vịt mềm, không bị khô. Thường được ăn kèm với bún tươi và rau sống.',
    summary: 'Vịt thả đồng hầm cùng hạt sen tươi và thuốc bắc, món ăn bổ dưỡng đặc trưng Đồng Tháp.',
    category: 'món chính',
    priceRange: 'trung bình',
    location: 'Các nhà hàng, quán ăn tại Cao Lãnh, Tháp Mười',
    specialty: 'Đặc sản Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
      'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    ],
    ingredients: [
      'Vịt thả đồng',
      'Hạt sen tươi',
      'Thuốc bắc',
      'Gừng',
      'Hành tây',
      'Nấm hương',
      'Bún tươi',
      'Rau sống',
    ],
    cookingMethod:
      'Vịt được làm sạch, ướp gia vị và hầm cùng hạt sen tươi, thuốc bắc trong nồi đất hoặc nồi áp suất. Hầm trong 1-2 giờ cho đến khi thịt vịt mềm, hạt sen chín bở. Nước dùng có vị ngọt thanh, mùi thơm đặc trưng của thuốc bắc.',
    servingSize: '1 phần (cho 2-3 người)',
    nutritionInfo: {
      calories: 320,
      protein: 28,
      carbs: 15,
      fat: 18,
    },
    tags: ['vịt tiềm', 'hạt sen', 'món chính', 'bổ dưỡng'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Bún cá rô đồng',
    slug: 'bun-ca-ro-dong',
    description:
      'Cá rô đồng được chiên vàng ruộm, thịt cá chắc, thơm. Nước dùng có vị chua ngọt thanh, được nấu từ cà chua, me, dứa. Món ăn được ăn kèm với bún tươi, rau đắng đất, bông súng non và các loại rau rừng đặc trưng miền Tây.',
    summary: 'Bún cá rô đồng với cá chiên vàng giòn, nước dùng chua ngọt thanh.',
    category: 'món chính',
    priceRange: 'giá rẻ',
    location: 'Các quán ăn ven đường, chợ địa phương',
    specialty: 'Đặc sản miền Tây',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Cá rô đồng',
      'Bún tươi',
      'Cà chua',
      'Me',
      'Dứa',
      'Rau đắng đất',
      'Bông súng',
      'Rau rừng',
      'Ớt',
    ],
    cookingMethod:
      'Cá rô đồng được làm sạch, chiên vàng giòn. Nước dùng được nấu từ cà chua, me, dứa tạo vị chua ngọt thanh. Khi ăn, cho bún vào tô, thêm cá chiên, chan nước dùng nóng và ăn kèm với rau sống.',
    servingSize: '1 tô',
    nutritionInfo: {
      calories: 380,
      protein: 22,
      carbs: 45,
      fat: 15,
    },
    tags: ['bún cá', 'cá rô', 'món chính', 'miền tây'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Bánh phồng tôm Sa Giang',
    slug: 'banh-phong-tom-sa-giang',
    description:
      'Bánh phồng tôm Sa Giang nổi tiếng với độ giòn tan, thơm mùi tôm và vị đậm đà. Bánh được làm thủ công từ tôm tươi, bột và các gia vị đặc trưng. Khi nướng, bánh phồng lên, giòn rụm, ăn kèm với rau sống và nước mắm chua ngọt.',
    summary: 'Bánh phồng tôm thủ công nổi tiếng của làng nghề Sa Giang, giòn tan và thơm mùi tôm.',
    category: 'bánh kẹo',
    priceRange: 'giá rẻ',
    location: 'Làng bánh phồng tôm Sa Giang, Sa Đéc',
    specialty: 'Đặc sản Sa Đéc',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/8/8a/Prawn_Cracker_with_Black_Pepper.jpg',
    ],
    ingredients: ['Tôm tươi', 'Bột năng', 'Bột gạo', 'Gia vị', 'Dầu ăn'],
    cookingMethod:
      'Tôm được xay nhuyễn cùng bột và gia vị. Bánh được cán mỏng bằng tay, phơi khô và nướng trên than củi cho đến khi phồng lên, giòn tan.',
    servingSize: '1 đĩa',
    nutritionInfo: {
      calories: 280,
      protein: 8,
      carbs: 45,
      fat: 8,
    },
    tags: ['bánh phồng tôm', 'sa giang', 'bánh kẹo', 'đặc sản'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Nem Lai Vung',
    slug: 'nem-lai-vung',
    description:
      'Nem Lai Vung là đặc sản nổi tiếng của huyện Lai Vung, Đồng Tháp. Nem được làm từ thịt heo ba chỉ, da heo, thính gạo và các gia vị đặc trưng. Nem có vị chua ngọt thanh, thơm mùi thính, ăn kèm với bánh tráng, rau sống và nước mắm pha.',
    summary: 'Nem chua đặc sản Lai Vung với vị chua ngọt thanh, thơm mùi thính gạo.',
    category: 'món phụ',
    priceRange: 'giá rẻ',
    location: 'Lai Vung, Đồng Tháp',
    specialty: 'Đặc sản Lai Vung',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Thịt heo ba chỉ',
      'Da heo',
      'Thính gạo',
      'Tỏi',
      'Ớt',
      'Đường',
      'Muối',
      'Bánh tráng',
      'Rau sống',
    ],
    cookingMethod:
      'Thịt heo và da heo được thái nhỏ, trộn với thính gạo, tỏi, ớt và các gia vị. Hỗn hợp được gói trong lá chuối và ủ lên men tự nhiên trong 2-3 ngày cho đến khi có vị chua ngọt thanh.',
    servingSize: '1 đĩa',
    nutritionInfo: {
      calories: 220,
      protein: 15,
      carbs: 20,
      fat: 10,
    },
    tags: ['nem', 'lai vung', 'món phụ', 'đặc sản'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Cá lóc nướng cuốn lá sen',
    slug: 'ca-loc-nuong-cuon-la-sen',
    description:
      'Cá lóc đồng được nướng trên than củi, thịt cá chắc, thơm. Khi ăn, cá được cuốn trong lá sen non cùng với bún tươi, rau sống và nước mắm pha. Món ăn có vị thanh mát từ lá sen, kết hợp với vị ngọt của cá nướng.',
    summary: 'Cá lóc nướng than củi cuốn trong lá sen non, món ăn đặc trưng mùa sen.',
    category: 'món chính',
    priceRange: 'trung bình',
    location: 'Các nhà hàng sinh thái, khu du lịch Tràm Chim, Xẻo Quýt',
    specialty: 'Đặc sản mùa sen',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Cá lóc đồng',
      'Lá sen non',
      'Bún tươi',
      'Rau sống',
      'Nước mắm pha',
      'Gia vị nướng',
    ],
    cookingMethod:
      'Cá lóc được làm sạch, ướp gia vị và nướng trên than củi cho đến khi chín vàng, thơm. Khi ăn, cá được cuốn trong lá sen non cùng với bún và rau sống.',
    servingSize: '1 phần',
    nutritionInfo: {
      calories: 350,
      protein: 30,
      carbs: 25,
      fat: 15,
    },
    tags: ['cá lóc', 'nướng', 'lá sen', 'món chính'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Lẩu cá linh bông điên điển',
    slug: 'lau-ca-linh-bong-dien-dien',
    description:
      'Lẩu cá linh là món ăn đặc trưng mùa nước nổi. Cá linh từ Biển Hồ về theo nước lũ, thịt cá mềm, ngọt. Bông điên điển nở vàng rực vào mùa nước nổi, có vị đắng nhẹ, thanh mát. Nước lẩu có vị chua ngọt thanh, ăn kèm với bún tươi và rau sống.',
    summary: 'Lẩu cá linh với bông điên điển, món ăn đặc trưng mùa nước nổi Đồng Tháp.',
    category: 'món chính',
    priceRange: 'trung bình',
    location: 'Các nhà hàng, quán ăn mùa nước nổi (tháng 8-11)',
    specialty: 'Đặc sản mùa nước nổi',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Cá linh tươi',
      'Bông điên điển',
      'Cà chua',
      'Me',
      'Dứa',
      'Bún tươi',
      'Rau sống',
      'Gia vị',
    ],
    cookingMethod:
      'Nước lẩu được nấu từ cà chua, me, dứa tạo vị chua ngọt thanh. Cá linh được làm sạch, cho vào nồi lẩu. Bông điên điển được hái tươi, cho vào lẩu khi ăn. Ăn kèm với bún và rau sống.',
    servingSize: '1 nồi (cho 4-6 người)',
    nutritionInfo: {
      calories: 280,
      protein: 20,
      carbs: 30,
      fat: 10,
    },
    tags: ['lẩu', 'cá linh', 'bông điên điển', 'mùa nước nổi'],
    featured: true,
    region: 'Nam',
  },
  {
    name: 'Cơm lá sen',
    slug: 'com-la-sen',
    description:
      'Cơm được nấu cùng hạt sen, đậu xanh và các nguyên liệu khác, sau đó gói trong lá sen non và hấp chín. Cơm có mùi thơm đặc trưng của lá sen, vị ngọt thanh từ hạt sen. Món ăn thường được ăn kèm với thịt kho hoặc cá kho.',
    summary: 'Cơm gói trong lá sen non, thơm mùi sen và ngọt vị hạt sen.',
    category: 'món chính',
    priceRange: 'trung bình',
    location: 'Các nhà hàng sinh thái, khu du lịch',
    specialty: 'Đặc sản mùa sen',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Gạo',
      'Hạt sen',
      'Đậu xanh',
      'Lá sen non',
      'Gia vị',
    ],
    cookingMethod:
      'Cơm được nấu cùng hạt sen và đậu xanh. Sau đó gói trong lá sen non và hấp chín. Khi ăn, mở lá sen và thưởng thức cơm thơm mùi sen.',
    servingSize: '1 phần',
    nutritionInfo: {
      calories: 320,
      protein: 8,
      carbs: 65,
      fat: 3,
    },
    tags: ['cơm', 'lá sen', 'hạt sen', 'món chính'],
    featured: false,
    region: 'Nam',
  },
  {
    name: 'Chè sen',
    slug: 'che-sen',
    description:
      'Chè sen là món tráng miệng đặc trưng của Đồng Tháp. Chè được nấu từ hạt sen tươi, đậu xanh, nước cốt dừa và đường. Chè có vị ngọt thanh, thơm mùi sen và béo ngậy từ nước cốt dừa. Thường được ăn lạnh vào mùa hè.',
    summary: 'Chè hạt sen tươi với nước cốt dừa, món tráng miệng thanh mát.',
    category: 'đồ uống',
    priceRange: 'giá rẻ',
    location: 'Các quán chè, nhà hàng địa phương',
    specialty: 'Đặc sản Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Hạt sen tươi',
      'Đậu xanh',
      'Nước cốt dừa',
      'Đường',
      'Lá dứa',
    ],
    cookingMethod:
      'Hạt sen và đậu xanh được nấu chín mềm. Sau đó cho đường và nước cốt dừa vào, nấu thêm một lúc. Chè được để nguội hoặc ăn lạnh.',
    servingSize: '1 ly',
    nutritionInfo: {
      calories: 180,
      protein: 4,
      carbs: 35,
      fat: 5,
    },
    tags: ['chè', 'hạt sen', 'đồ uống', 'tráng miệng'],
    featured: false,
    region: 'Nam',
  },
  {
    name: 'Bánh xèo miền Tây',
    slug: 'banh-xeo-mien-tay',
    description:
      'Bánh xèo miền Tây có kích thước lớn hơn bánh xèo miền Trung, vỏ bánh giòn, vàng ruộm. Nhân bánh gồm tôm, thịt ba chỉ, giá đỗ và đậu xanh. Bánh được ăn kèm với rau sống, bánh tráng và nước mắm pha chua ngọt.',
    summary: 'Bánh xèo miền Tây với vỏ giòn, nhân đầy đặn tôm thịt.',
    category: 'món chính',
    priceRange: 'giá rẻ',
    location: 'Các quán bánh xèo ven đường, chợ địa phương',
    specialty: 'Đặc sản miền Tây',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/c/cf/Nem_chua.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    ],
    ingredients: [
      'Bột gạo',
      'Bột nghệ',
      'Tôm',
      'Thịt ba chỉ',
      'Giá đỗ',
      'Đậu xanh',
      'Rau sống',
      'Bánh tráng',
    ],
    cookingMethod:
      'Bột được pha với nước và bột nghệ. Đổ bánh trên chảo nóng, cho nhân vào giữa, gập đôi bánh lại. Chiên cho đến khi vỏ bánh giòn, vàng ruộm.',
    servingSize: '1 cái',
    nutritionInfo: {
      calories: 320,
      protein: 15,
      carbs: 40,
      fat: 12,
    },
    tags: ['bánh xèo', 'miền tây', 'món chính'],
    featured: false,
    region: 'Nam',
  },
  {
    name: 'Bánh tét lá cẩm',
    slug: 'banh-tet-la-cam',
    description:
      'Bánh tét lá cẩm là biến thể đặc biệt của bánh tét truyền thống. Bánh được gói bằng lá cẩm (lá dứa) thay vì lá chuối, tạo màu xanh đẹp mắt và mùi thơm đặc trưng. Nhân bánh gồm đậu xanh, thịt ba chỉ và trứng muối.',
    summary: 'Bánh tét gói bằng lá cẩm, màu xanh đẹp mắt và thơm mùi lá dứa.',
    category: 'bánh kẹo',
    priceRange: 'trung bình',
    location: 'Các làng nghề, chợ địa phương, đặc biệt dịp Tết',
    specialty: 'Đặc sản Tết Đồng Tháp',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Prawn_Cracker.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/8/8a/Prawn_Cracker_with_Black_Pepper.jpg',
    ],
    ingredients: [
      'Gạo nếp',
      'Lá cẩm (lá dứa)',
      'Đậu xanh',
      'Thịt ba chỉ',
      'Trứng muối',
      'Gia vị',
    ],
    cookingMethod:
      'Gạo nếp được nấu với nước lá cẩm để có màu xanh. Bánh được gói bằng lá cẩm, nhân đậu xanh, thịt và trứng muối ở giữa. Luộc bánh trong 6-8 giờ cho đến khi chín.',
    servingSize: '1 đòn',
    nutritionInfo: {
      calories: 450,
      protein: 12,
      carbs: 70,
      fat: 15,
    },
    tags: ['bánh tét', 'lá cẩm', 'bánh kẹo', 'tết'],
    featured: false,
    region: 'Nam',
  },
  {
    name: 'Xôi sen',
    slug: 'xoi-sen',
    description:
      'Xôi sen được nấu từ gạo nếp và hạt sen tươi. Xôi có màu trắng ngà, thơm mùi sen và vị ngọt thanh. Thường được ăn kèm với muối mè, đậu phộng hoặc thịt kho. Món ăn phổ biến trong các dịp lễ, Tết và các sự kiện địa phương.',
    summary: 'Xôi nấu cùng hạt sen tươi, thơm mùi sen và vị ngọt thanh.',
    category: 'món phụ',
    priceRange: 'giá rẻ',
    location: 'Các quán xôi, chợ địa phương',
    specialty: 'Đặc sản Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Gạo nếp',
      'Hạt sen tươi',
      'Muối mè',
      'Đậu phộng',
    ],
    cookingMethod:
      'Gạo nếp và hạt sen được ngâm qua đêm, sau đó nấu cùng nhau cho đến khi chín mềm. Xôi được đảo đều và ăn kèm với muối mè hoặc đậu phộng.',
    servingSize: '1 phần',
    nutritionInfo: {
      calories: 280,
      protein: 6,
      carbs: 55,
      fat: 5,
    },
    tags: ['xôi', 'hạt sen', 'món phụ'],
    featured: false,
    region: 'Nam',
  },
  {
    name: 'Canh chua bông súng',
    slug: 'canh-chua-bong-sung',
    description:
      'Canh chua bông súng là món canh đặc trưng của miền Tây. Canh có vị chua ngọt thanh từ me, cà chua, dứa. Bông súng non có vị đắng nhẹ, giòn, thanh mát. Món ăn thường được nấu với cá lóc, cá tra hoặc tôm tươi.',
    summary: 'Canh chua với bông súng non, món ăn thanh mát đặc trưng miền Tây.',
    category: 'món phụ',
    priceRange: 'giá rẻ',
    location: 'Các nhà hàng, quán ăn địa phương',
    specialty: 'Đặc sản miền Tây',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bun_Mam_Soc_Trang_-_fish%2C_prawns%2C_pork_-_Vinh_Long_Market_VND20000_-_1.jpg',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    ],
    ingredients: [
      'Bông súng non',
      'Cá lóc hoặc tôm',
      'Cà chua',
      'Me',
      'Dứa',
      'Đậu bắp',
      'Giá đỗ',
      'Rau om',
    ],
    cookingMethod:
      'Nước canh được nấu từ me, cà chua, dứa tạo vị chua ngọt thanh. Cá hoặc tôm được cho vào nấu chín. Cuối cùng cho bông súng và các loại rau vào, nấu vừa chín tới.',
    servingSize: '1 tô',
    nutritionInfo: {
      calories: 150,
      protein: 12,
      carbs: 15,
      fat: 5,
    },
    tags: ['canh chua', 'bông súng', 'món phụ', 'miền tây'],
    featured: false,
    region: 'Nam',
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await Comment.deleteMany();
    await Blog.deleteMany();
    await Place.deleteMany();
    await Food.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(sampleUsers);
    const adminUser = createdUsers[0]._id;
    const lanSen = createdUsers[1]._id;
    const minhDuc = createdUsers[2]._id;
    const huongSen = createdUsers[3]._id;
    const vanThanh = createdUsers[4]._id;
    const thaoLinh = createdUsers[5]._id;

    const blogsWithAuthor = sampleBlogs.map((blog) => ({
      ...blog,
      author: adminUser,
    }));

    const createdPlaces = await Place.insertMany(samplePlaces);
    const createdBlogs = await Blog.insertMany(blogsWithAuthor);
    const createdFoods = await Food.insertMany(sampleFoods);

    // Thêm comments cho các blog
    const sampleComments = [
      {
        blog: createdBlogs[0]._id, // Tràm Chim mùa sếu về
        user: lanSen,
        content: 'Bài viết rất hay! Mình đã đi Tràm Chim vào tháng 1 và thấy sếu đầu đỏ rất nhiều. Cảm ơn tác giả đã chia sẻ kinh nghiệm.',
        status: 'visible',
      },
      {
        blog: createdBlogs[0]._id,
        user: minhDuc,
        content: 'Đài quan sát chim ở đây rất đẹp, mình đã chụp được nhiều ảnh đẹp. Mọi người nhớ mang ống nhòm nhé!',
        status: 'visible',
      },
      {
        blog: createdBlogs[1]._id, // Làng hoa Sa Đéc
        user: thaoLinh,
        content: 'Làng hoa Sa Đéc đẹp quá! Mình đã check-in được rất nhiều ảnh đẹp. Đặc biệt là cầu treo băng qua kênh hoa.',
        status: 'visible',
      },
      {
        blog: createdBlogs[1]._id,
        user: huongSen,
        content: 'Hủ tiếu Sa Đéc ở chợ ngon lắm! Mình đã thử và rất thích. Cảm ơn tác giả đã giới thiệu.',
        status: 'visible',
      },
      {
        blog: createdBlogs[2]._id, // Ẩm thực Đồng Tháp
        user: vanThanh,
        content: 'Vịt tiềm hạt sen là món mình thích nhất! Nước dùng ngọt từ sen, mùi thảo mộc rất dễ ăn.',
        status: 'visible',
      },
      {
        blog: createdBlogs[2]._id,
        user: lanSen,
        content: 'Bún cá rô đồng ăn với rau đắng đất và bông súng non ngon tuyệt! Mọi người nên thử.',
        status: 'visible',
      },
      {
        blog: createdBlogs[3]._id, // Nhà cổ Huỳnh Thủy Lê
        user: minhDuc,
        content: 'Ngôi nhà cổ rất đẹp, kiến trúc Pháp - Việt độc đáo. Mình đã chụp được nhiều ảnh đẹp.',
        status: 'visible',
      },
      {
        blog: createdBlogs[4]._id, // Mùa nước nổi
        user: thaoLinh,
        content: 'Mùa nước nổi là thời điểm đẹp nhất để tham quan Đồng Tháp! Mình đã đi vào tháng 9 và rất thích.',
        status: 'visible',
      },
      {
        blog: createdBlogs[4]._id,
        user: vanThanh,
        content: 'Chèo xuồng hái bông điên điển rất thú vị! Bông điên điển nở vàng rực vào mùa nước nổi.',
        status: 'visible',
      },
      {
        blog: createdBlogs[5]._id, // Làng chiếu Định Yên
        user: huongSen,
        content: 'Mình đã mua chiếu về làm quà, chất lượng rất tốt! Nghệ nhân ở đây rất nhiệt tình.',
        status: 'visible',
      },
      {
        blog: createdBlogs[6]._id, // Chợ nổi Cái Bè
        user: lanSen,
        content: 'Chợ nổi rất nhộn nhịp! Mình đã mua được nhiều trái cây tươi và đặc sản địa phương.',
        status: 'visible',
      },
      {
        blog: createdBlogs[7]._id, // Xoài cát chu
        user: thaoLinh,
        content: 'Xoài cát chu ngon quá! Mình đã hái được nhiều trái xoài chín vàng, vị ngọt thanh rất đặc trưng.',
        status: 'visible',
      },
      {
        blog: createdBlogs[8]._id, // Bánh phồng tôm
        user: minhDuc,
        content: 'Bánh phồng tôm Sa Giang giòn và thơm lắm! Mình đã học làm bánh và rất thích trải nghiệm này.',
        status: 'visible',
      },
      {
        blog: createdBlogs[9]._id, // Gáo Giồng
        user: vanThanh,
        content: 'Đài quan sát chim cao 18m rất ấn tượng! Từ trên đài có thể ngắm toàn cảnh rừng tràm rất đẹp.',
        status: 'visible',
      },
    ];

    await Comment.insertMany(sampleComments);

    // Thêm một số places và blogs vào favorite của users
    await User.findByIdAndUpdate(lanSen, {
      savedPlaces: [createdPlaces[0]._id, createdPlaces[1]._id],
      favoriteBlogs: [createdBlogs[0]._id, createdBlogs[1]._id],
    });

    await User.findByIdAndUpdate(minhDuc, {
      savedPlaces: [createdPlaces[0]._id, createdPlaces[4]._id],
      favoriteBlogs: [createdBlogs[0]._id, createdBlogs[9]._id],
    });

    await User.findByIdAndUpdate(huongSen, {
      savedPlaces: [createdPlaces[3]._id, createdPlaces[8]._id],
      favoriteBlogs: [createdBlogs[2]._id, createdBlogs[5]._id],
    });

    console.log('✅ Seed dữ liệu Đồng Tháp thành công!');
    console.log(`   - ${createdUsers.length} users`);
    console.log(`   - ${createdPlaces.length} địa điểm`);
    console.log(`   - ${createdBlogs.length} bài viết`);
    console.log(`   - ${createdFoods.length} món ăn`);
    console.log(`   - ${sampleComments.length} bình luận`);
    process.exit();
  } catch (error) {
    console.error('❌ Lỗi seed dữ liệu', error);
    process.exit(1);
  }
};

const clearData = async () => {
  try {
    await connectDB();
    await Comment.deleteMany();
    await Blog.deleteMany();
    await Place.deleteMany();
    await Food.deleteMany();
    await User.deleteMany();
    console.log('Đã xoá toàn bộ dữ liệu');
    process.exit();
  } catch (error) {
    console.error('Không thể xoá dữ liệu', error);
    process.exit(1);
  }
};

if (process.argv.includes('--clear')) {
  clearData();
} else {
  seedData();
}
