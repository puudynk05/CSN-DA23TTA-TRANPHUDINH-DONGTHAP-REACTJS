import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { cultureTimeline, coreValues } from '../data/content';

const AboutPage = () => (
  <>
    <Helmet>
      <title>Giới thiệu Đồng Tháp | Thuần khiết như hồn sen</title>
      <meta
        name="description"
        content="Lịch sử, văn hoá và slogan Thuần khiết như hồn sen của tỉnh Đồng Tháp."
      />
    </Helmet>

    <section className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm uppercase tracking-[0.5em] text-black">Giới thiệu</p>
      <h1 className="mt-4 font-display text-4xl text-black">
        Đồng Tháp – Thuần khiết như hồn sen
      </h1>
      <p className="mt-4 text-lg text-black">
        Từ vùng đất trũng Đồng Tháp Mười, nơi người dân "đi ghe nhiều hơn đi bộ", Đồng Tháp đã chuyển mình trở thành điểm đến sinh thái – văn hoá. Slogan "Thuần khiết như hồn sen" là lời cam kết gìn giữ thiên nhiên, phát triển du lịch xanh và tôn vinh người dân hiếu khách.
      </p>
    </section>

    <section className="mx-auto max-w-5xl px-4 py-16">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Cột trái: Timeline */}
        <div className="space-y-6 lg:pr-8 lg:border-r lg:border-black">
          <div>
            <p className="text-sm uppercase tracking-[0.5em] text-black">Dòng thời gian</p>
            <h2 className="mt-2 font-display text-3xl text-black">Lịch sử hình thành</h2>
          </div>
          {cultureTimeline.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, translateX: -10 }}
              whileInView={{ opacity: 1, translateX: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-black bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black">
                {item.period}
              </p>
              <h3 className="mt-2 font-display text-2xl text-black">{item.title}</h3>
              <p className="mt-2 text-black">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Cột phải: Lịch sử & Core Values */}
        <div className="space-y-8 lg:pl-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.5em] text-black">Lịch sử</p>
            <h2 className="font-display text-3xl text-black">Dấu ấn văn hoá Đồng Tháp</h2>
            <div className="mt-4 overflow-hidden rounded-3xl border border-black">
              <img
                src="https://images2.thanhnien.vn/528068263637045248/2025/9/17/edit_photo_tfqlucdyqf-1758100431.jpg"
                alt="Đồng Tháp - Văn hoá và lịch sử"
                className="h-64 w-full object-cover"
              />
            </div>
            <p className="text-black">
              Hệ thống di sản gồm Gò Tháp, Khu di tích Xẻo Quýt, nhà cổ Huỳnh Thủy Lê, làng nghề Sa Đéc... phản ánh sự giao thoa Việt – Hoa – Khmer. Người Đồng Tháp xem sen là biểu tượng của sự thanh sạch, kiên cường nên đưa sen vào kiến trúc, ẩm thực, du lịch.
            </p>
            <p className="text-black">
              Tỉnh liên tục tổ chức Lễ hội Sen Đồng Tháp, Tuần lễ Văn hoá – Du lịch để quảng bá sản phẩm mới như cà phê sen, mỹ phẩm sen, thời trang sen.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.5em] text-black">Giá trị cốt lõi</p>
            {coreValues.map((value) => (
              <div key={value.title} className="rounded-3xl border border-black bg-white p-6">
                <h3 className="font-display text-xl text-black">{value.title}</h3>
                <p className="mt-2 text-sm text-black">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="border-t border-black bg-white">
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-black">Slogan</p>
        <h2 className="mt-4 font-display text-3xl text-black">
          "Thuần khiết như hồn sen" – lời chào của người Đồng Tháp với thế giới.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-black">
          Slogan thể hiện chiến lược phát triển du lịch bền vững, khẳng định sức sống mãnh liệt của sen – loài hoa vươn lên từ bùn lầy nhưng vẫn tinh khôi. Tất cả trải nghiệm trên website này đều xoay quanh câu chuyện sen hồng.
        </p>
      </div>
    </section>
  </>
);

export default AboutPage;
