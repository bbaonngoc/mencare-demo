import { useState, type FormEvent } from 'react'
import logo from './logo1.jpeg'
import logoBg from './logo.png'
import './App.css'

type FormData = {
  skinType: string
  issues: string[]
  note: string
  imageName?: string
}

const skinTypes = ['Da dầu', 'Da hỗn hợp', 'Da khô', 'Da nhạy cảm', 'Da thường']

const issueOptions = [
  'Mụn viêm / đầu đen',
  'Đổ dầu, lỗ chân lông to',
  'Khô căng, bong tróc',
  'Kích ứng sau cạo râu',
  'Thâm, xỉn màu',
  'Da dễ kích ứng',
]

const educationBlocks = [
  {
    title: 'Da nam có gì khác da nữ?',
    points: [
      'Dày hơn ~20-25% và tuyến dầu hoạt động mạnh hơn',
      'Lỗ chân lông thường to, dễ bít tắc sau vận động',
      'Thường xuyên chịu kích ứng cơ học do cạo râu',
    ],
  },
  {
    title: 'Các vấn đề da phổ biến ở nam giới',
    points: ['Mụn do dầu & mồ hôi', 'Viêm lỗ chân lông', 'Da nhạy cảm sau cạo', 'Bong tróc nhẹ do thiếu ẩm', 'Cháy nắng khi di chuyển ngoài trời'],
  },
  {
    title: 'Nguyên tắc chăm sóc da cơ bản',
    points: ['Làm sạch dịu nhẹ sáng/tối', 'Bổ sung ẩm sau rửa mặt', 'Chống nắng khi ra ngoài', 'Hạn chế chà xát mạnh khi cạo râu'],
  },
]

const productGroups = [
  {
    name: 'Sữa rửa mặt',
    description: 'Làm sạch dịu, hạn chế khô căng và bào mòn da.',
    items: [
      { name: 'Gel rửa mặt cân bằng', skinType: 'Da dầu / hỗn hợp', desc: 'Bọt mịn, không sulfate, hỗ trợ giảm bóng dầu.' },
      { name: 'Sữa rửa mặt phục hồi', skinType: 'Da khô / nhạy cảm', desc: 'Độ pH 5.5, bổ sung ceramide và panthenol.' },
    ],
  },
  {
    name: 'Kem dưỡng',
    description: 'Khóa ẩm vừa đủ, không bí tắc lỗ chân lông.',
    items: [
      { name: 'Gel-cream nhẹ mặt', skinType: 'Da dầu', desc: 'Kết cấu gel, thấm nhanh, có niacinamide 5%.' },
      { name: 'Kem dưỡng phục hồi', skinType: 'Da khô / nhạy cảm', desc: 'Bổ sung ceramide, peptide, giảm đỏ rát sau cạo.' },
    ],
  },
  {
    name: 'Chống nắng',
    description: 'Bảo vệ da khỏi tia UV – bước tối thiểu cho mọi loại da.',
    items: [
      { name: 'Chống nắng không bóng', skinType: 'Mọi loại da', desc: 'Lọc khoáng lai, không để lại vệt trắng rõ.' },
      { name: 'Chống nắng thể thao', skinType: 'Da dầu / vận động', desc: 'Chống trôi mồ hôi, bền màu khi hoạt động ngoài trời.' },
    ],
  },
]

const mockResult = {
  comment:
    'Da đổ dầu vùng chữ T, có mụn ẩn nhẹ. Cần làm sạch ổn định và cấp ẩm nhẹ để giảm tiết dầu bù.',
  notes: [
    'Tránh chà xát mạnh khi rửa mặt hoặc cạo râu.',
    'Ưu tiên sản phẩm không chứa cồn khô, hương liệu nồng.',
    'Duy trì chống nắng hằng ngày, kể cả khi trời râm.',
  ],
  routine: {
    morning: ['Rửa mặt dịu nhẹ', 'Serum Niacinamide 5%', 'Kem dưỡng mỏng nhẹ', 'Chống nắng SPF 50'],
    night: ['Rửa mặt 2 bước nếu có kem chống nắng', 'Serum BHA 2% (2-3 lần/tuần)', 'Kem dưỡng phục hồi'],
  },
}

function App() {
  const [formData, setFormData] = useState<FormData>({ skinType: '', issues: [], note: '', imageName: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleIssueToggle = (value: string) => {
    setFormData((prev) => {
      const exists = prev.issues.includes(value)
      const issues = exists ? prev.issues.filter((item) => item !== value) : [...prev.issues, value]
      return { ...prev, issues }
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="relative min-h-screen bg-white text-[#044178]">
      <div className="watermark" style={{ backgroundImage: `url(${logoBg})` }} />
      <div className="grid-overlay absolute inset-0" />
      <div className="relative max-w-6xl mx-auto px-4 pb-16 z-10">
        <header className="sticky top-0 z-10 backdrop-blur bg-white/90 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="MENCARE+ logo" className="h-10 w-10 rounded-xl border border-[#044178]/30 object-cover" />
      <div>
                <p className="font-semibold text-[#051a34]">MENCARE+</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-[#044178]">
              <a href="#van-de" className="hover:text-[#051a34] transition">Vấn đề</a>
              <a href="#hieu-ve-da" className="hover:text-[#051a34] transition">Hiểu về da</a>
              <a href="#tu-van" className="hover:text-[#051a34] transition">Cá nhân hóa</a>
              <a href="#san-pham" className="hover:text-[#051a34] transition">Gợi ý sản phẩm</a>
              <a href="#ve-chung-toi" className="hover:text-[#051a34] transition">Về MENCARE+</a>
            </nav>
            <a
              href="#tu-van"
              className="rounded-full bg-[#044178] px-5 py-2.5 text-lg font-semibold text-white hover:bg-[#051a34] transition-all duration-200 shadow-lg shadow-sky-500/30 border border-[#044178] hover:-translate-y-0.5"
            >
              <span className="block leading-tight">Bắt đầu tư vấn</span>
            </a>
          </div>
        </header>

        <main className="mt-8 flex flex-col gap-8">
          <section className="surface rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#044178]/12 via-transparent to-[#051a34]/10 pointer-events-none" />
            <div className="relative space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-[#051a34] leading-[1.1] tracking-tight">
                <span className="text-[#044178]">MENCARE+</span> – Giải pháp chăm sóc da cá nhân hóa cho nam giới
              </h1>
              <p className="text-base md:text-lg text-[#044178]/80 max-w-5xl leading-relaxed">
                Giúp bạn hiểu làn da của mình, nhận tư vấn từ chuyên gia và tiếp cận các sản phẩm phù hợp một cách khoa học và minh bạch.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Đúng nhu cầu', 'Đúng giải pháp', 'Đúng sản phẩm'].map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-[#044178]/10 border border-[#044178]/25 text-[#044178]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section id="van-de" className="surface rounded-3xl p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#044178]">Vấn đề của nam giới khi chăm sóc da</p>
                <h2 className="text-3xl font-semibold text-[#051a34] mt-2 leading-tight">Tại sao MENCARE+ cần tồn tại?</h2>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: 'Thiếu kiến thức', desc: 'Không rõ da mình thuộc loại nào, dễ mua sai sản phẩm.' },
                { title: 'Quá nhiều lựa chọn', desc: 'Khó chọn giữa hàng trăm loại sữa rửa mặt, serum, kem dưỡng.' },
                { title: 'Không có quy trình chăm sóc phù hợp', desc: 'Quy trình chung chung không xử lý vấn đề riêng của từng người.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-[#044178]" />
                    <p className="text-lg font-semibold text-[#051a34]">{item.title}</p>
                  </div>
                  <p className="text-sm text-[#044178] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="hieu-ve-da" className="surface rounded-3xl p-10 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#044178]">Hiểu về da nam</p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {educationBlocks.map((block) => (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <h3 className="text-xl font-semibold text-[#051a34] leading-tight">{block.title}</h3>
                  <ul className="space-y-3 text-[#044178] leading-relaxed">
                    {block.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#044178]" />
                        <span className="font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="tu-van" className="surface rounded-3xl p-10 space-y-8">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-[#044178]">Cá nhân hóa & tư vấn</p>
              <p className="text-[#044178]/80 max-w-3xl leading-relaxed">
                Người dùng điền thông tin, gửi yêu cầu. Sau submit, hệ thống hiển thị kết quả mẫu: nhận xét, lưu ý và quy trình chăm sóc sáng/tối.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
              >
                <div>
                  <label className="block text-sm font-semibold text-[#051a34] mb-2">Loại da</label>
                  <select
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-[#044178] focus:border-[#044178] focus:outline-none"
                    value={formData.skinType}
                    onChange={(e) => setFormData((prev) => ({ ...prev, skinType: e.target.value }))}
                    required
                  >
                    <option value="">Chọn loại da...</option>
                    {skinTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="block text-sm font-semibold text-[#051a34] mb-2">Vấn đề da (có thể chọn nhiều)</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {issueOptions.map((issue) => {
                      const checked = formData.issues.includes(issue)
                      return (
                        <label
                          key={issue}
                          className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm cursor-pointer transition ${
                            checked ? 'border-[#044178] bg-[#044178]/10 text-[#051a34]' : 'border-slate-200 bg-white text-[#044178]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleIssueToggle(issue)}
                            className="mt-1 accent-[#044178]"
                          />
                          <span>{issue}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#051a34] mb-2">Mô tả thêm</label>
                  <textarea
                    className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-[#044178] focus:border-[#044178] focus:outline-none"
                    rows={3}
                    placeholder="Ví dụ: Da đổ dầu sau khi tập gym, thỉnh thoảng có mụn viêm vùng cằm..."
                    value={formData.note}
                    onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#051a34] mb-2">Tải ảnh lên</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="block w-full text-sm text-[#044178] file:mr-4 file:rounded-lg file:border-0 file:bg-[#044178] file:px-4 file:py-2 file:text-white file:cursor-pointer file:hover:bg-[#051a34]"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      setFormData((prev) => ({ ...prev, imageName: file?.name ?? '' }))
                    }}
                  />
                  {formData.imageName && (
                    <p className="text-xs text-[#044178]/70 mt-1">Đã chọn: {formData.imageName}</p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#044178] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#051a34] transition shadow-lg shadow-sky-500/30 border border-[#044178]"
                  >
                    Gửi yêu cầu tư vấn
                  </button>
                  {submitted && (
                    <span className="text-sm text-[#044178]">Đã gửi – xem kết quả bên phải.</span>
                  )}
                </div>
              </form>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#044178]">Kết quả</p>
                    <h3 className="text-xl font-semibold text-[#051a34]">Nhận xét & quy trình mẫu</h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[#044178] leading-relaxed">{mockResult.comment}</p>
                  <div>
                    <p className="text-sm font-semibold text-[#051a34] mb-2">Lưu ý chăm sóc</p>
                    <ul className="space-y-3 text-[#044178] leading-relaxed">
                      {mockResult.notes.map((note) => (
                        <li key={note} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-[#044178]" />
                          <span className="font-semibold text-[#051a34]">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70">
                      <p className="text-sm font-semibold text-[#044178] mb-2">Chu trình sáng</p>
                      <ul className="space-y-2 text-[#051a34] leading-relaxed">
                        {mockResult.routine.morning.map((step) => (
                          <li key={step} className="flex gap-2">
                            <span className="mt-1 h-2 w-2 rounded-full bg-[#044178]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70">
                      <p className="text-sm font-semibold text-[#044178] mb-2">Chu trình tối</p>
                      <ul className="space-y-2 text-[#051a34] leading-relaxed">
                        {mockResult.routine.night.map((step) => (
                          <li key={step} className="flex gap-2">
                            <span className="mt-1 h-2 w-2 rounded-full bg-[#044178]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {!submitted && (
                    <p className="text-xs text-[#044178]/70 italic">
                      Đây là dữ liệu mẫu. Sau khi nhấn &quot;Gửi yêu cầu tư vấn&quot;, xem thông điệp xác nhận ở form để trình diễn luồng.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="san-pham" className="surface rounded-3xl p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#044178]">Gợi ý các sản phẩm phù hợp</p>
                <h2 className="text-3xl font-semibold text-[#051a34] mt-2 leading-tight">Nhóm sản phẩm phù hợp cho nam giới</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {productGroups.map((group) => (
                <div
                  key={group.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#044178]">{group.name}</p>
                    <p className="text-[#044178] mt-2 leading-relaxed">{group.description}</p>
                  </div>
                  <div className="space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 transition-all duration-200 hover:-translate-y-1 hover:border-[#044178]/40 hover:shadow-lg hover:shadow-slate-200/70"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-[#051a34]">{item.name}</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-[#044178]/10 text-[#044178] border border-[#044178]/30">
                            {item.skinType}
                          </span>
                        </div>
                        <p className="text-sm text-[#044178] leading-relaxed">{item.desc}</p>
                        <button className="text-sm font-semibold text-[#044178] hover:text-[#051a34] transition">
                          Xem sản phẩm
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="ve-chung-toi" className="surface rounded-3xl p-10 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#044178]">Về MENCARE+</p>
              <h2 className="text-3xl font-semibold text-[#051a34] mt-2 leading-tight">Tầm nhìn & định hướng</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
                <p className="text-lg font-semibold text-[#051a34]">Tầm nhìn</p>
                <p className="text-[#044178] leading-relaxed">
                  Trở thành trợ lý chăm sóc da đáng tin cậy cho nam giới tại Việt Nam – đơn giản, rõ ràng, không phức tạp.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
                <p className="text-lg font-semibold text-[#051a34]">Giá trị cốt lõi</p>
                <ul className="space-y-2 text-[#044178]">
                  <li className="font-semibold">• Minh bạch thông tin sản phẩm</li>
                  <li className="font-semibold">• Tư vấn ngắn gọn, dễ áp dụng</li>
                  <li className="font-semibold">• Tập trung vào đặc thù da nam</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
                <p className="text-lg font-semibold text-[#051a34]">Định hướng phát triển</p>
                <ul className="space-y-2 text-[#044178]">
                  <li className="font-semibold">• AI phân tích da qua ảnh</li>
                  <li className="font-semibold">• Ứng dụng di động theo dõi quy trình chăm sóc</li>
                  <li className="font-semibold">• Cá nhân hóa sâu hơn theo thời gian sử dụng</li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
