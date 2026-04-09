const QUESTION_GROUPS = [
  {
    variable: "PU",
    title: "Nhận thức về tính hữu ích của AI",
    source: "Technology Acceptance Model",
    items: [
      [
        "PU1",
        "Việc sử dụng AI giúp tôi hoàn thành công việc nhanh hơn so với khi không sử dụng.",
      ],
      [
        "PU2",
        "AI góp phần nâng cao hiệu quả làm việc của tôi trong môi trường văn phòng.",
      ],
      ["PU3", "AI giúp cải thiện chất lượng công việc."],
      ["PU4", "Việc sử dụng AI giúp tôi làm việc năng suất hơn."],
    ],
  },
  {
    variable: "PEOU",
    title: "Nhận thức về tính dễ sử dụng của AI",
    source: "Technology Acceptance Model",
    items: [
      ["PEOU1", "Các công cụ AI dễ học cách sử dụng."],
      ["PEOU2", "Tôi dễ dàng sử dụng AI trong công việc hằng ngày."],
      ["PEOU3", "Giao diện và chức năng của các công cụ AI dễ hiểu."],
      ["PEOU4", "Tôi không gặp nhiều khó khăn khi sử dụng AI."],
    ],
  },
  {
    variable: "FC",
    title: "Điều kiện hỗ trợ công nghệ",
    source: "Unified Theory of Acceptance and Use of Technology",
    items: [
      ["FC1", "Tổ chức cung cấp đầy đủ thiết bị và hệ thống để sử dụng AI."],
      ["FC2", "Tôi nhận được sự hỗ trợ kỹ thuật khi gặp vấn đề với AI."],
      ["FC3", "Tổ chức có chương trình đào tạo giúp nhân viên sử dụng AI."],
      [
        "FC4",
        "Hệ thống công nghệ thông tin của tổ chức đủ tốt để triển khai AI.",
      ],
    ],
  },
  {
    variable: "SI",
    title: "Ảnh hưởng của tổ chức",
    source: "Unified Theory of Acceptance and Use of Technology",
    items: [
      ["SI1", "Lãnh đạo khuyến khích nhân viên sử dụng AI trong công việc."],
      ["SI2", "Đồng nghiệp của tôi thường xuyên sử dụng AI."],
      ["SI3", "Tổ chức khuyến khích đổi mới và ứng dụng công nghệ mới."],
      ["SI4", "Tôi cảm thấy cần sử dụng AI vì môi trường làm việc xung quanh."],
    ],
  },
  {
    variable: "EP",
    title: "Hiệu suất làm việc của nhân viên",
    source: "Tổng hợp từ các nghiên cứu về hiệu suất làm việc",
    items: [
      ["EP1", "AI giúp tôi hoàn thành công việc hiệu quả hơn."],
      ["EP2", "AI giúp tôi nâng cao năng suất làm việc."],
      ["EP3", "AI giúp tôi giảm sai sót trong công việc."],
      ["EP4", "AI giúp tôi cải thiện chất lượng công việc."],
    ],
  },
];

const REFERENCE_TABLES = [
  {
    title: "Bảng thành phần hệ thống AI hỗ trợ điều hành",
    columns: ["Thành phần", "Chức năng chính"],
    rows: [
      [
        "Tầng kết nối",
        "Thu thập dữ liệu từ Camera, cảm biến IoT và các phần mềm nghiệp vụ.",
      ],
      [
        "Tầng xử lý",
        "Làm sạch dữ liệu, áp dụng các thuật toán thống kê và học máy (AI).",
      ],
      [
        "Tầng hiển thị",
        "Dashboard trực quan hóa tại các Trung tâm điều hành thông minh (IOC).",
      ],
      [
        "Tầng phản hồi",
        "Gửi cảnh báo đến điện thoại của cán bộ chuyên trách để xử lý tại hiện trường.",
      ],
    ],
  },
  {
    title: "Bảng so sánh phân tích truyền thống và phân tích bằng AI",
    columns: ["Đặc điểm", "Hệ thống truyền thống", "Hệ thống bằng AI"],
    rows: [
      [
        "Dữ liệu",
        "Chủ yếu là số liệu có cấu trúc",
        "Số, chữ, hình ảnh, âm thanh",
      ],
      [
        "Cách tiếp cận",
        "Nhìn về quá khứ (Hậu kiểm)",
        "Hướng tới tương lai (Tiền kiểm / Dự báo)",
      ],
      ["Tốc độ", "Chậm, có độ trễ", "Tức thời (Real-time)"],
      [
        "Vai trò con người",
        "Trực tiếp tính toán, phân tích",
        "Giám sát và ra quyết định chiến lược",
      ],
    ],
  },
  {
    title: "Bảng giải pháp triển khai AI",
    columns: ["Trụ cột", "Giải pháp cụ thể"],
    rows: [
      [
        "Công nghệ",
        "Xây dựng hạ tầng đám mây dùng chung, chuẩn hóa định dạng dữ liệu (API) để liên thông.",
      ],
      [
        "Pháp lý",
        "Ban hành Luật Bảo vệ dữ liệu cá nhân, Quy tắc đạo đức AI và cơ chế thử nghiệm (Sandbox).",
      ],
      [
        "Con người",
        "Đào tạo kỹ năng số cho cán bộ, xây dựng văn hóa quyết định dựa trên dữ liệu từ cấp lãnh đạo.",
      ],
    ],
  },
];

function average(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function classify(mean) {
  if (mean >= 4) return "Rất tích cực";
  if (mean >= 3) return "Tích cực";
  if (mean >= 2) return "Trung bình";
  return "Thấp";
}

function computeFromAnswers(respondent, answers) {
  const summaries = {};
  QUESTION_GROUPS.forEach((group) => {
    const values = group.items.map(([code]) => Number(answers[code] || 0));
    summaries[group.variable] = {
      title: group.title,
      source: group.source,
      mean: Number(average(values).toFixed(2)),
      values,
    };
  });
  const overallMean = Number(
    (
      Object.values(summaries).reduce((acc, item) => acc + item.mean, 0) /
      Object.keys(summaries).length
    ).toFixed(2),
  );
  return {
    respondent,
    answers,
    summaries,
    overallMean,
    result:
      overallMean >= 4
        ? "Tác động rất tích cực"
        : overallMean >= 3
          ? "Tác động tích cực"
          : overallMean >= 2
            ? "Tác động trung bình"
            : "Tác động thấp",
    createdAt: new Date().toISOString(),
  };
}

function getStoredResponses() {
  return JSON.parse(localStorage.getItem("nckh_2026_lt_responses") || "[]");
}

function saveResponse(payload) {
  const list = getStoredResponses();
  list.push(payload);
  localStorage.setItem("nckh_2026_lt_responses", JSON.stringify(list));
  localStorage.setItem("nckh_2026_lt_payload", JSON.stringify(payload));
}

function buildAutoConclusion(dataset) {
  if (!dataset.length) return "Chưa có dữ liệu để kết luận.";
  const overall = Number(
    (
      dataset.reduce((acc, item) => acc + item.overallMean, 0) / dataset.length
    ).toFixed(2),
  );
  const groupMeans = {};
  QUESTION_GROUPS.forEach((group) => {
    groupMeans[group.variable] = Number(
      (
        dataset.reduce(
          (acc, item) => acc + item.summaries[group.variable].mean,
          0,
        ) / dataset.length
      ).toFixed(2),
    );
  });
  const strongest = Object.entries(groupMeans).sort((a, b) => b[1] - a[1])[0];
  const weakest = Object.entries(groupMeans).sort((a, b) => a[1] - b[1])[0];
  return `Trên ${dataset.length} phiếu khảo sát, mức tác động trung bình của AI đến hiệu suất làm việc đạt ${overall}/5, cho thấy xu hướng ${classify(overall).toLowerCase()}. Biến có điểm cao nhất là ${strongest[0]} (${groupMeans[strongest[0]]}), trong khi biến cần cải thiện thêm là ${weakest[0]} (${groupMeans[weakest[0]]}). Điều này gợi ý rằng tổ chức nên tiếp tục đầu tư vào các điều kiện triển khai và hỗ trợ sử dụng AI để tối ưu hiệu suất làm việc.`;
}

window.NCKH_APP = {
  QUESTION_GROUPS,
  REFERENCE_TABLES,
  computeFromAnswers,
  getStoredResponses,
  saveResponse,
  buildAutoConclusion,
  classify,
};
