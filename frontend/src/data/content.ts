import type { FoodSpot } from '../types';

export const heroHighlights = [
  {
    title: 'Tràm Chim',
    description: 'Vùng Ramsar thứ 4 của Việt Nam với 233 loài chim nước.',
    badge: 'Sinh thái',
  },
  {
    title: 'Sa Đéc',
    description: 'Thủ phủ hoa miền Tây rực rỡ bốn mùa.',
    badge: 'Làng nghề',
  },
  {
    title: 'Thuần khiết như hồn sen',
    description: 'Slogan thể hiện bản sắc Đồng Tháp hiện đại.',
    badge: 'Slogan',
  },
];

export const stats = [
  { label: 'Di tích & danh thắng', value: '120+' },
  { label: 'Lễ hội thường niên', value: '30+' },
  { label: 'Làng nghề truyền thống', value: '22' },
  { label: 'Tỉ lệ xanh hoá đô thị', value: '65%' },
];

export const foodHighlights: FoodSpot[] = [
  {
    name: 'Hủ tiếu Sa Đéc',
    description:
      'Sợi to mềm, nước lèo trong thanh với topping thịt ba rọi, tóp mỡ, lòng heo.',
    image:
      'https://images.unsplash.com/photo-1543352634-6a9f2c0df929?auto=format&fit=crop&w=900&q=80',
    priceRange: '45.000đ - 60.000đ',
    location: 'Chợ Sa Đéc, Đồng Tháp',
    specialty: 'Ăn kèm rau sống miền Tây, tương ớt me',
  },
  {
    name: 'Vịt tiềm hạt sen',
    description:
      'Vịt thả đồng hầm cùng hạt sen, thuốc bắc, ăn kèm bún hoặc mì.',
    image:
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80',
    priceRange: '120.000đ - 180.000đ',
    location: 'TP. Cao Lãnh, Đồng Tháp',
    specialty: 'Nước dùng ngọt từ sen, mùi thảo mộc dễ ăn',
  },
  {
    name: 'Bún cá rô đồng',
    description:
      'Cá rô vàng ruộm, ăn cùng bắp chuối, rau rừng và mắm me chua.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    priceRange: '35.000đ - 45.000đ',
    location: 'Huyện Tháp Mười',
    specialty: 'Ăn kèm rau đắng đất, bông súng non.',
  },
];

export const coreValues = [
  {
    title: 'Sống cùng nhịp nước',
    description: 'Tôn trọng hệ sinh thái ngập nước và mô hình du lịch tái sinh.',
  },
  {
    title: 'Gìn giữ làng nghề',
    description: 'Các làng hoa, làng chiếu, bánh phồng tôm phát triển cùng công nghệ.',
  },
  {
    title: 'Ẩm thực sen hồng',
    description: 'Đưa sen vào mọi sản phẩm: ẩm thực, mỹ phẩm, trang trí.',
  },
];

export const cultureTimeline = [
  {
    period: 'Thế kỷ 17 - 18',
    title: 'Khẩn hoang Đồng Tháp Mười',
    detail:
      'Lưu dân Kiến Phong, Sa Đéc khai hoang lập ấp, hình thành văn minh sông nước.',
  },
  {
    period: '1900 - 1930',
    title: 'Sa Đéc - thương cảng phồn hoa',
    detail: 'Nhà cổ Huỳnh Thủy Lê, làng hoa Tân Quy Đông nổi tiếng khắp Đông Dương.',
  },
  {
    period: '1975 - nay',
    title: 'Miền đất sen hồng',
    detail:
      'Đồng Tháp định vị du lịch sinh thái, slogan "Thuần khiết như hồn sen" ra đời.',
  },
];

export const placeCategories = [
  'Tất cả',
  'Sinh thái',
  'Lịch sử',
  'Làng nghề',
  'Trải nghiệm sen',
];

export const districts = ['Tam Nông', 'Cao Lãnh', 'Sa Đéc', 'Tháp Mười'];

export const blogTags = ['Sinh thái', 'Lịch sử', 'Ẩm thực', 'Trải nghiệm'];
