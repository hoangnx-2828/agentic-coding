import type { Locale } from "@/lib/i18n/config";

/**
 * Long-form detail for each award category — Figma "Award system" (zFYDgyj_pD).
 * VI copy transcribed from the design; EN is a short working summary.
 * TODO(awards-copy): verify exact VI wording against the MoMorph spec and get a
 * proper EN translation. TODO(awards-source): move to Supabase `awards`.
 */
interface Bi {
  vi: string;
  en: string;
}
export interface AwardDetail {
  quantity: string;
  quantityUnit: Bi;
  values: { amount: string; note: Bi }[];
  description: Bi;
}

const perAward: Bi = { vi: "cho mỗi giải thưởng", en: "per award" };

export const AWARD_DETAILS: Record<string, AwardDetail> = {
  "top-talent": {
    quantity: "10",
    quantityUnit: { vi: "Cá nhân", en: "individuals" },
    values: [{ amount: "7.000.000 VNĐ", note: perAward }],
    description: {
      vi: "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc toàn diện – những người không ngừng khẳng định năng lực chuyên môn vững vàng, hiệu suất công việc vượt trội, luôn mang lại giá trị vượt kỳ vọng, được đánh giá cao bởi khách hàng và đồng đội. Với tinh thần sẵn sàng nhận mọi nhiệm vụ tổ chức giao phó, họ luôn là nguồn cảm hứng, thúc đẩy động lực và tạo ảnh hưởng tích cực đến cả tập thể.",
      en: "Top Talent honors all-around outstanding individuals — those who consistently prove strong expertise, superb performance, and value beyond expectations, highly regarded by clients and teammates alike.",
    },
  },
  "top-project": {
    quantity: "02",
    quantityUnit: { vi: "Tập thể", en: "teams" },
    values: [{ amount: "15.000.000 VNĐ", note: perAward }],
    description: {
      vi: "Giải thưởng Top Project vinh danh các tập thể dự án xuất sắc với kết quả kinh doanh vượt kỳ vọng, hiệu quả vận hành tối ưu và tinh thần làm việc tận tâm. Đây là các dự án có độ phức tạp kỹ thuật cao, tối ưu hóa nguồn lực và chi phí tốt, đem lại lợi nhuận vượt trội và nhận được phản hồi tích cực từ khách hàng. Các thành viên luôn tuân thủ nghiêm ngặt các tiêu chuẩn phát triển trong quá trình triển khai dự án, tạo nên mô hình mẫu về sự xuất sắc và chuyên nghiệp.",
      en: "Top Project honors outstanding project teams with business results beyond expectations, optimal operations, and dedication — technically complex projects that deliver superb profit and delight clients.",
    },
  },
  "top-project-leader": {
    quantity: "03",
    quantityUnit: { vi: "Cá nhân", en: "individuals" },
    values: [{ amount: "7.000.000 VNĐ", note: perAward }],
    description: {
      vi: "Giải thưởng Top Project Leader vinh danh những nhà quản lý dự án xuất sắc – những người hội tụ năng lực quản trị vững vàng, khả năng truyền cảm hứng mạnh mẽ, và tư duy “Aim High – Be Agile” trong mọi bài toán và bối cảnh. Dưới sự dẫn dắt của họ, các thành viên không chỉ cùng nhau vượt qua thử thách và đạt được mục tiêu đề ra, mà còn giữ vững ngọn lửa nhiệt huyết, tinh thần Wasshoi, và trưởng thành để trở thành phiên bản tinh hoa – hạnh phúc hơn của chính mình.",
      en: "Top Project Leader honors excellent project managers — strong leadership, powerful inspiration, and an “Aim High – Be Agile” mindset that guides teams through every challenge.",
    },
  },
  "best-manager": {
    quantity: "01",
    quantityUnit: { vi: "Cá nhân", en: "individual" },
    values: [{ amount: "10.000.000 VNĐ", note: perAward }],
    description: {
      vi: "Giải thưởng Best Manager vinh danh những nhà lãnh đạo tiêu biểu – người đã dẫn dắt đội ngũ của mình tạo ra kết quả vượt kỳ vọng, tác động nổi bật đến hiệu quả kinh doanh và sự phát triển bền vững của tổ chức. Dưới sự lãnh đạo của họ, đội ngũ luôn chinh phục và làm chủ mọi mục tiêu bằng năng lực đa nhiệm, khả năng phối hợp hiệu quả, và tư duy ứng dụng công nghệ linh hoạt trong kỷ nguyên số. Họ truyền cảm hứng để tập thể trở nên tự tin, tràn đầy năng lượng, sẵn sàng đón nhận và dám dẫn đầu tạo ra những thay đổi có tính cách mạng.",
      en: "Best Manager honors exemplary leaders who guide their teams to results beyond expectations, with outstanding impact on business and sustainable growth in the digital era.",
    },
  },
  "signature-2025-creator": {
    quantity: "01",
    quantityUnit: { vi: "Cá nhân hoặc tập thể", en: "individual or team" },
    values: [
      { amount: "5.000.000 VNĐ", note: { vi: "cho giải cá nhân", en: "individual award" } },
      { amount: "8.000.000 VNĐ", note: { vi: "cho giải tập thể", en: "team award" } },
    ],
    description: {
      vi: "Giải thưởng Signature vinh danh cá nhân hoặc tập thể thể hiện tinh thần đặc trưng mà Sun* hướng tới trong từng thời kỳ. Trong năm 2025, giải thưởng Signature vinh danh Creator – cá nhân/tập thể mang tư duy chủ động và nhạy bén, luôn nhìn thấy cơ hội trong thách thức và tiên phong trong hành động. Với tư duy kiến tạo và tinh thần “Creator” đặc trưng của Sun*, họ không chỉ chủ động ứng phó trước sự thay đổi mà còn chủ động tạo ra cải tiến, góp phần định hình chuẩn mực mới cho cách mà người Sun* tạo giá trị.",
      en: "Signature honors the individual or team embodying the spirit Sun* pursues each era. In 2025 it honors the Creator — proactive, sharp minds who see opportunity in challenge and shape new standards.",
    },
  },
  mvp: {
    quantity: "01",
    quantityUnit: { vi: "Cá nhân", en: "individual" },
    values: [{ amount: "15.000.000 VNĐ", note: perAward }],
    description: {
      vi: "Giải thưởng MVP vinh danh cá nhân xuất sắc nhất năm – gương mặt tiêu biểu đại diện cho toàn bộ tập thể Sun*. Họ là người đã thể hiện năng lực vượt trội, tinh thần cống hiến bền bỉ và tầm ảnh hưởng sâu rộng, để lại dấu ấn mạnh mẽ trong hành trình của Sun* suốt năm qua. Không chỉ nổi bật bởi hiệu suất và kết quả công việc, họ còn là nguồn cảm hứng lan tỏa thông qua suy nghĩ, hành động và ảnh hưởng tích cực tới cả tập thể. MVP là người hội tụ đầy đủ phẩm chất của người Sun* ưu tú, đồng thời mang trên mình trọng trách trở thành hình mẫu đại diện cho tinh thần Sun*, góp phần dẫn dắt tập thể vươn tới những đỉnh cao mới.",
      en: "MVP honors the year's most outstanding individual — a representative face of all of Sun*, with superb ability, enduring dedication, and far-reaching influence that leaves a strong mark.",
    },
  },
};

export const bi = (b: Bi, locale: Locale): string => (locale === "en" ? b.en : b.vi);
