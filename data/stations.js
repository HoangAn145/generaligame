/**
 * Dữ liệu chuẩn hóa toàn bộ 4 chặng, 8 trạm kiểm soát và Ngã ba tương lai
 * chuyển thể chính xác từ GDD "Tô Màu Ngày Mai (Generali – VITA Sức Khỏe Như Ý)".
 */
window.GAME_DATA = {
  chapters: [
    { id: 1, name: "Nhận ra", stations: [1, 2], theme: "morning" },
    { id: 2, name: "Quan tâm", stations: [3, 4], theme: "rain" },
    { id: 3, name: "Tìm hiểu", stations: [5, 6], theme: "vita" },
    { id: 4, name: "Cân nhắc", stations: [7, 8], theme: "library" },
  ],

  tutorialSteps: [
    {
      step: 1,
      title: "ĐỒNG HÀNH CÙNG GENI",
      text: "Điều khiển Geni chạy trên con đường và chạm màn hình hoặc nhấn phím Space để nhảy qua các chướng ngại vật.",
      icon: "jump",
    },
    {
      step: 2,
      title: "KHÁM PHÁ 8 TRẠM",
      text: "Trên đường đi, Geni sẽ dừng chân tại 8 cổng trạm. Mỗi trạm có một thử thách tương tác và một câu hỏi về cuộc sống, sức khỏe hoặc bảo hiểm.",
      icon: "gate",
    },
    {
      step: 3,
      title: "THU THẬP GAM MÀU",
      text: "Sau mỗi lựa chọn, bạn sẽ nhận được một gam màu và một chi tiết hình ảnh. Tất cả được lưu vào Túi Tranh, chờ đến khi về đích để hoàn thiện.",
      icon: "palette",
    },
    {
      step: 4,
      title: "LỰA CHỌN VÀ HOÀN THIỆN",
      text: "Khi thu thập đủ 8 gam màu, hãy chọn hướng đi cho ngày mai và trở về Xưởng Vẽ để tô điểm những chi tiết còn thiếu trong bức tranh.",
      icon: "canvas",
    },
  ],

  introCopy:
    "Bức tranh cuộc sống đã có những gam màu của ước mơ, trải nghiệm và những điều bạn đang theo đuổi. Nhưng vẫn còn một vài chi tiết đang chờ được tô điểm để hành trình ngày mai thêm trọn vẹn. Hãy cùng Geni bước vào hành trình khám phá, vượt qua những thử thách và tìm kiếm những gam màu còn thiếu để hoàn thiện bức tranh của chính mình!",

  tutorialGeniLead:
    "Bạn thấy không, bức tranh đã có rất nhiều màu sắc, nhưng vẫn còn những chi tiết chưa được hoàn thiện. Trên hành trình sắp tới, Geni sẽ cùng bạn vượt qua các chướng ngại vật, khám phá 8 trạm và thu thập những gam màu còn thiếu. Mỗi lựa chọn của bạn sẽ mở khóa một màu sắc và một chi tiết hình ảnh riêng. Hãy cùng nhau hoàn thiện bức tranh này!",

  stations: [
    {
      id: 1,
      code: "01",
      chapterId: 1,
      chapterName: "Nhận ra",
      theme: "morning",
      title: "Sắc màu ưu tiên",
      colorName: "Vàng Ước Mơ",
      elementId: "sun_road",
      elementName: "Mặt trời & con đường",
      miniGameType: "yellow_pencils",
      gateColor: "#E5A52F",
      obstacles: ["paint_bucket", "easel_marker"],
      lead:
        "Trước khi tô điểm cho bức tranh cuộc sống, hãy nhìn lại những điều bạn đang dành nhiều sự quan tâm nhất. Đâu là gam màu được ưu tiên trong bức tranh hiện tại của bạn?",
      question:
        "Trong bức tranh cuộc sống hiện tại, bạn đang dành nhiều màu sắc nhất cho điều gì?",
      options: [
        {
          key: "A",
          label: "Công việc và phát triển sự nghiệp",
          shortLabel: "Sự nghiệp",
          symbol: "briefcase",
          color: "#E5A52F", // Dùng chung một mã #E5A52F cho cả 3 đáp án Trạm 01
          feedback:
            "Bạn đang dành nhiều tâm huyết để xây dựng nền tảng sự nghiệp. Giữa những mục tiêu cần hoàn thành, đừng quên dành một khoảng màu cho việc chăm sóc sức khỏe – điều giúp bạn tiếp tục theo đuổi hành trình ấy.",
        },
        {
          key: "B",
          label: "Trải nghiệm và những đam mê",
          shortLabel: "Đam mê",
          symbol: "compass",
          color: "#E5A52F",
          feedback:
            "Bạn muốn cuộc sống có thật nhiều trải nghiệm đáng nhớ. Để tiếp tục khám phá những điều mình yêu thích, việc quan tâm và chăm sóc bản thân cũng cần được đặt vào hành trình.",
        },
        {
          key: "C",
          label: "Chăm sóc bản thân và xây dựng cuộc sống cân bằng",
          shortLabel: "Cân bằng",
          symbol: "sprout",
          color: "#E5A52F",
          feedback:
            "Bạn đã dành một gam màu cho chính mình. Hãy tiếp tục nuôi dưỡng những thói quen tích cực và tìm hiểu cách chủ động chuẩn bị cho sức khỏe trong tương lai.",
        },
      ],
      postMessage:
        "Mỗi người có một bức tranh khác nhau, nhưng sức khỏe đều là một gam màu đáng được quan tâm.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 2,
      code: "02",
      chapterId: 1,
      chapterName: "Nhận ra",
      theme: "morning_busy",
      title: "Tô màu nhịp sống",
      colorName: "Xanh Nhịp Sống",
      elementId: "clock_cup_leaf",
      elementName: "Đồng hồ, cốc nước & chiếc lá",
      miniGameType: "blue_pencils",
      gateColor: "#6CA8BE",
      obstacles: ["alarm_clock", "paper_stack"],
      lead:
        "Deadline, cuộc hẹn, những kế hoạch liên tiếp... Có bao giờ bạn dành cả ngày để hoàn thành mọi việc mà quên dành thời gian cho chính mình?",
      question:
        "Khi lịch trình công việc trở nên bận rộn, bạn thường chăm sóc bản thân như thế nào?",
      options: [
        {
          key: "A",
          label:
            "Hoàn thành công việc trước, những việc chăm sóc bản thân để cuối tuần tính.",
          shortLabel: "Cuối tuần tính",
          symbol: "calendar",
          color: "#A7CCD9",
          feedback:
            "Bạn đang cố gắng hoàn thành trách nhiệm của mình. Nhưng chăm sóc sức khỏe không nhất thiết phải chờ đến khi có thời gian rảnh; đôi khi một giấc ngủ đủ và bữa ăn đúng giờ đã là khởi đầu đáng giá.",
        },
        {
          key: "B",
          label: "Cố gắng duy trì một vài thói quen nhỏ dù bận rộn.",
          shortLabel: "Thói quen nhỏ",
          symbol: "droplet",
          color: "#6CA8BE",
          feedback:
            "Bạn đã biết dành những khoảng thời gian nhỏ cho bản thân. Hãy tiếp tục duy trì sự cân bằng ấy, bởi sức khỏe được chăm sóc từ những lựa chọn hằng ngày.",
        },
        {
          key: "C",
          label: "Chỉ quan tâm đến sức khỏe khi cảm thấy mệt mỏi.",
          shortLabel: "Khi mệt mới lo",
          symbol: "clock",
          color: "#35768E",
          feedback:
            "Đôi khi chúng ta chỉ nhận ra giá trị của việc chăm sóc bản thân khi cơ thể lên tiếng. Hãy thử dành cho sức khỏe một vị trí chủ động hơn, thay vì chỉ phản ứng khi có dấu hiệu bất thường.",
        },
      ],
      postMessage:
        "Sức khỏe không nên là nét màu chỉ được tô khi những gam màu khác đã hoàn thành.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 3,
      code: "03",
      chapterId: 2,
      chapterName: "Quan tâm",
      theme: "fog",
      title: "Khoảng màu dễ lãng quên",
      colorName: "Xanh Chăm Sóc",
      elementId: "heart_sprout",
      elementName: "Trái tim & chiếc lá mầm",
      miniGameType: "fog_wipe",
      gateColor: "#7CA96C",
      obstacles: ["ink_puddle", "big_eraser"],
      lead:
        "Giữa những kế hoạch và bộn bề cuộc sống, đôi khi chúng ta dễ bỏ qua những tín hiệu nhỏ từ cơ thể. Có những điều tưởng chừng không đáng kể nhưng lại cần được quan tâm đúng lúc.",
      question:
        "Khi cơ thể xuất hiện những dấu hiệu bất thường kéo dài, điều gì thường ảnh hưởng đến quyết định đi kiểm tra sức khỏe của bạn?",
      options: [
        {
          key: "A",
          label: "Công việc và thời gian",
          shortLabel: "Thời gian",
          symbol: "clock",
          color: "#AFCB9E",
          feedback:
            "Những kế hoạch và công việc đôi khi khiến việc thăm khám bị trì hoãn. Tuy nhiên, đừng để sự bận rộn khiến bạn bỏ qua những tín hiệu cần được quan tâm.",
        },
        {
          key: "B",
          label: "Chi phí thăm khám",
          shortLabel: "Chi phí",
          symbol: "coin",
          color: "#7CA96C",
          feedback:
            "Chi phí là một trong những điều nhiều người cân nhắc khi chăm sóc sức khỏe. Bên cạnh việc chuẩn bị tài chính, bạn có thể tìm hiểu những quyền lợi y tế và nguồn hỗ trợ mình đang có.",
        },
        {
          key: "C",
          label: "Chưa xác định được mức độ cần thiết",
          shortLabel: "Chưa rõ mức độ",
          symbol: "search",
          color: "#467A48",
          feedback:
            "Đôi khi chúng ta phân vân không biết dấu hiệu của cơ thể có đáng lo hay không. Nếu tình trạng kéo dài hoặc khiến bạn lo lắng, hãy chủ động tìm kiếm tư vấn từ cơ sở y tế hoặc người có chuyên môn.",
        },
      ],
      postMessage:
        "Đừng đợi đến khi một nét vẽ bị đứt đoạn mới nhận ra giá trị của việc chăm sóc bức tranh.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 4,
      code: "04",
      chapterId: 2,
      chapterName: "Quan tâm",
      theme: "rain",
      title: "Tô thêm gam màu dự phòng",
      colorName: "Cam Dự Phòng",
      elementId: "piggy_umbrella",
      elementName: "Hũ tiết kiệm & chiếc ô",
      miniGameType: "rain_umbrellas",
      gateColor: "#E58D51",
      obstacles: ["rain_puddle", "paint_roller"],
      lead:
        "Cuộc sống không phải lúc nào cũng diễn ra theo kế hoạch. Một khoản chi phí y tế bất ngờ có thể làm thay đổi những dự định bạn đang theo đuổi. Vậy bạn sẽ tìm đến nguồn lực nào để có thêm sự chủ động?",
      question:
        "Nếu bất ngờ phát sinh một khoản chi phí y tế, bạn nghĩ nguồn lực nào có thể hỗ trợ mình trước tiên?",
      options: [
        {
          key: "A",
          label: "Tiền tiết kiệm cá nhân",
          shortLabel: "Tiết kiệm",
          symbol: "jar",
          color: "#F0BA88",
          feedback:
            "Một khoản tiết kiệm có thể giúp bạn chủ động hơn khi phát sinh chi phí. Việc duy trì quỹ dự phòng, dù bắt đầu từ những khoản nhỏ, cũng là một cách chuẩn bị thiết thực cho tương lai.",
        },
        {
          key: "B",
          label: "Bảo hiểm y tế hoặc quyền lợi từ công ty",
          shortLabel: "BHYT / Công ty",
          symbol: "badge",
          color: "#E58D51",
          feedback:
            "Bạn đã nghĩ đến những nguồn hỗ trợ mình có thể đang sở hữu. Hãy tìm hiểu kỹ phạm vi quyền lợi, mức hỗ trợ và điều kiện áp dụng để biết mình được bảo vệ như thế nào.",
        },
        {
          key: "C",
          label: "Sự hỗ trợ từ gia đình và những nguồn lực khác",
          shortLabel: "Gia đình & khác",
          symbol: "home",
          color: "#C76A31",
          feedback:
            "Sự đồng hành của gia đình và những nguồn lực xung quanh có thể giúp bạn trong những tình huống khó khăn. Bên cạnh đó, việc chủ động xây dựng kế hoạch tài chính riêng cũng rất đáng cân nhắc.",
        },
      ],
      postMessage:
        "Một bức tranh cuộc sống không chỉ cần những gam màu đẹp, mà còn cần sự chuẩn bị trước những thay đổi bất ngờ.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 5,
      code: "05",
      chapterId: 3,
      chapterName: "Tìm hiểu",
      theme: "windy",
      title: "Phối màu điểm tựa",
      colorName: "Đỏ Điểm Tựa",
      elementId: "shield_heart",
      elementName: "Tấm khiên & trái tim",
      miniGameType: "shields",
      gateColor: "#C76069",
      obstacles: ["paper_scroll", "gray_cloud"],
      lead:
        "Chăm sóc sức khỏe không chỉ là quan tâm đến hiện tại mà còn là chuẩn bị cho những tình huống ngoài dự tính. Bên cạnh những nguồn lực đang có, bảo hiểm sức khỏe có thể mang đến một lớp hỗ trợ tài chính bổ sung.",
      question:
        "Theo bạn, bảo hiểm sức khỏe thương mại có vai trò như thế nào trong kế hoạch bảo vệ tài chính?",
      options: [
        {
          key: "A",
          label: "Có thể thay thế cho bảo hiểm y tế.",
          shortLabel: "Thay thế BHYT",
          symbol: "shield",
          color: "#E09A9D",
          isCoreInsight: false,
          feedback:
            "Bảo hiểm sức khỏe thương mại không thay thế bảo hiểm y tế. Mỗi loại hình có phạm vi quyền lợi và điều kiện riêng, vì vậy bạn nên tìm hiểu cách chúng bổ trợ cho nhau.",
        },
        {
          key: "B",
          label: "Có thể chi trả toàn bộ chi phí khám chữa bệnh.",
          shortLabel: "Chi trả toàn bộ",
          symbol: "shield",
          color: "#C76069",
          isCoreInsight: false,
          feedback:
            "Không phải mọi chi phí y tế đều được bảo hiểm chi trả. Quyền lợi phụ thuộc vào phạm vi bảo hiểm, hạn mức và các điều kiện được quy định trong hợp đồng.",
        },
        {
          key: "C",
          label:
            "Bổ sung một lớp hỗ trợ tài chính khi phát sinh rủi ro thuộc phạm vi bảo hiểm.",
          shortLabel: "Lớp hỗ trợ bổ sung",
          symbol: "shield_star",
          color: "#982F3A",
          isCoreInsight: true,
          feedback:
            "Đây là một trong những vai trò của bảo hiểm sức khỏe thương mại. Khi hiểu rõ quyền lợi và điều kiện tham gia, bạn có thể cân nhắc giải pháp này như một phần trong kế hoạch bảo vệ tài chính.",
        },
      ],
      postMessage:
        "Một điểm tựa tốt không phải là lời hứa loại bỏ mọi rủi ro, mà là sự chuẩn bị có hiểu biết trước những điều có thể xảy ra.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 6,
      code: "06",
      chapterId: 3,
      chapterName: "Tìm hiểu",
      theme: "vita",
      title: "Mở hộp màu VITA",
      colorName: "Hồng Thấu Hiểu",
      elementId: "vita_card_cross",
      elementName: "Thẻ VITA & chữ thập y tế",
      miniGameType: "vita_gift_box",
      gateColor: "#D0809B",
      obstacles: ["paint_bucket", "paper_scroll"],
      lead:
        "Mỗi giải pháp bảo vệ sức khỏe đều có những quyền lợi riêng. Hãy cùng mở hộp màu VITA để khám phá những hỗ trợ mà sản phẩm mang đến cho hành trình chăm sóc sức khỏe của bạn.",
      vitaPositioning:
        "VITA – Sức Khỏe Như Ý là sản phẩm bảo hiểm sức khỏe cá nhân bán kèm. Quyền lợi nội trú là bắt buộc; ngoại trú, nha khoa và thai sản là quyền lợi tự chọn tùy theo nhu cầu và kế hoạch tham gia.",
      vitaFootnote:
        "Các hạn mức là giới hạn chi trả hàng năm theo chương trình, không phải số tiền mặc nhiên được nhận. Quyền lợi phụ thuộc vào phạm vi, giới hạn và điều kiện hợp đồng.",
      // Đúng 4 thẻ quyền lợi cốt lõi — tuyệt đối không mở rộng thành 6 thẻ.
      vitaCards: [
        {
          id: "inpatient",
          title: "Nội trú",
          badge: "Bắt buộc",
          isRequired: true,
          limit: "50 / 120 / 350 triệu đồng/năm",
          detail:
            "Hạn mức hàng năm: 50 / 120 / 350 triệu đồng theo Kế hoạch 50 / 120 / 350. Đây là quyền lợi bắt buộc.",
          color: "#E07A8B",
          icon: "hospital",
        },
        {
          id: "outpatient",
          title: "Ngoại trú",
          badge: "Tùy chọn",
          isRequired: false,
          limit: "3 / 6 / 12 triệu đồng/năm",
          detail:
            "Hạn mức hàng năm: 3 / 6 / 12 triệu đồng theo kế hoạch tương ứng. Đây là quyền lợi tùy chọn.",
          color: "#D0809B",
          icon: "stethoscope",
        },
        {
          id: "dental",
          title: "Nha khoa",
          badge: "Tùy chọn",
          isRequired: false,
          limit: "1 / 2,5 / 5 triệu đồng/năm",
          detail:
            "Hạn mức hàng năm: 1 / 2,5 / 5 triệu đồng theo kế hoạch tương ứng. Đây là quyền lợi tùy chọn.",
          color: "#AC4F73",
          icon: "tooth",
        },
        {
          id: "maternity",
          title: "Thai sản",
          badge: "Tùy chọn",
          isRequired: false,
          limit: "25 triệu đồng/năm (Kế hoạch 350)",
          detail:
            "Hạn mức hàng năm: 25 triệu đồng, chỉ áp dụng tại Kế hoạch 350 và theo quy tắc sản phẩm.",
          color: "#C46D8E",
          icon: "baby",
        },
      ],
      question:
        "Nhóm quyền lợi nào bạn quan tâm tìm hiểu sâu nhất cho bản thân?",
      options: [
        {
          key: "A",
          label: "Nhóm Nội trú cơ bản",
          shortLabel: "Nội trú cơ bản",
          symbol: "hospital",
          color: "#E5AFC0",
          feedback:
            "Nội trú là lớp bảo vệ cốt lõi và bắt buộc trong VITA – Sức Khỏe Như Ý với 3 lựa chọn Kế hoạch 50 / 120 / 350. Bạn có thể cân nhắc hạn mức phù hợp với nhu cầu của mình.",
        },
        {
          key: "B",
          label: "Nhóm Ngoại trú linh hoạt",
          shortLabel: "Ngoại trú linh hoạt",
          symbol: "stethoscope",
          color: "#D0809B",
          feedback:
            "Quyền lợi Ngoại trú tùy chọn giúp bổ sung sự linh hoạt cho nhu cầu thăm khám thông thường, với các mức hạn mức 3 / 6 / 12 triệu đồng/năm theo từng kế hoạch.",
        },
        {
          key: "C",
          label: "Nhóm Chăm sóc toàn diện Nha khoa & Thai sản",
          shortLabel: "Nha khoa & Thai sản",
          symbol: "sparkle",
          color: "#AC4F73",
          feedback:
            "Bạn đang hướng đến sự chuẩn bị rộng hơn cho từng giai đoạn cuộc sống. Lưu ý quyền lợi Thai sản áp dụng tại Kế hoạch 350 và cả hai quyền lợi đều theo quy tắc sản phẩm.",
        },
      ],
      postMessage:
        "Một điểm tựa phù hợp không nằm ở việc có thật nhiều quyền lợi, mà ở việc hiểu rõ mình đang lựa chọn điều gì.",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 7,
      code: "07",
      chapterId: 4,
      chapterName: "Cân nhắc",
      theme: "library",
      title: "Khám phá sắc độ quyền lợi",
      colorName: "Xanh Minh Bạch",
      elementId: "magnifier_doc",
      elementName: "Kính lúp & tài liệu hợp đồng",
      miniGameType: "magnifier_doc",
      gateColor: "#7894B3",
      obstacles: ["paper_scroll", "ink_bottle"],
      lead:
        "Đằng sau mỗi quyền lợi là những điều kiện và giới hạn cụ thể. Hiểu rõ các thông tin này sẽ giúp bạn biết mình được hỗ trợ trong trường hợp nào và cần lưu ý gì trước khi lựa chọn.",
      hotspots: [
        {
          id: "waiting",
          number: 1,
          title: "Thời gian chờ",
          summary:
            "Bệnh thông thường (ngoài Danh sách 1) & Nha khoa: 30 ngày • Bệnh thuộc Danh sách 1: 90 ngày • Thai sản: 270 ngày • Tai nạn: không áp dụng.",
          x: 28,
          y: 34,
        },
        {
          id: "copay",
          number: 2,
          title: "Mức đồng chi trả & hạn mức",
          summary:
            "Quyền lợi nội trú có phương án đồng chi trả 0% hoặc 20%. Hạn mức phụ thuộc vào từng gói kế hoạch và quyền lợi cụ thể.",
          x: 68,
          y: 52,
        },
        {
          id: "exclusion",
          number: 3,
          title: "Các trường hợp loại trừ",
          summary:
            "Cần đọc kỹ danh mục trường hợp không thuộc phạm vi bảo hiểm để hiểu rõ giới hạn quyền lợi của sản phẩm.",
          x: 38,
          y: 74,
        },
      ],
      extendedInfo: [
        {
          label: "Thời gian chờ",
          value:
            "Nội trú, ngoại trú do bệnh thông thường (không thuộc Danh sách 1): 30 ngày; các bệnh thuộc Danh sách 1: 90 ngày; trường hợp điều trị do tai nạn: không áp dụng thời gian chờ.",
        },
        {
          label: "Nha khoa",
          value: "Thời gian chờ tiêu chuẩn: 30 ngày.",
        },
        {
          label: "Thai sản",
          value: "Thời gian chờ áp dụng: 270 ngày.",
        },
        {
          label: "Cơ chế Đồng chi trả",
          value:
            "Quyền lợi nội trú có các phương án lựa chọn mức đồng chi trả là 0% hoặc 20%.",
        },
        {
          label: "Hạn mức chi trả",
          value:
            "Phụ thuộc vào từng gói kế hoạch và quyền lợi cụ thể được quy định trong hợp đồng.",
        },
      ],
      question:
        "Khi tìm hiểu một sản phẩm bảo hiểm sức khỏe, nội dung nào trong hợp đồng bạn muốn làm rõ nhất?",
      options: [
        {
          key: "A",
          label: "Thời gian chờ",
          shortLabel: "Thời gian chờ",
          symbol: "hourglass",
          color: "#AABDD2",
          feedback:
            "Bạn muốn biết sau khi tham gia bao lâu thì quyền lợi bảo hiểm được áp dụng. Đây là thông tin quan trọng cần kiểm tra trước khi quyết định tham gia.",
        },
        {
          key: "B",
          label: "Mức đồng chi trả và hạn mức bảo hiểm",
          shortLabel: "Đồng chi trả",
          symbol: "scale",
          color: "#7894B3",
          feedback:
            "Bạn quan tâm đến số tiền bảo hiểm hỗ trợ và phần chi phí mình cần cùng chi trả. Hãy tìm hiểu kỹ các hạn mức và tỷ lệ áp dụng trong từng chương trình.",
        },
        {
          key: "C",
          label: "Các trường hợp loại trừ",
          shortLabel: "Loại trừ",
          symbol: "document",
          color: "#476486",
          feedback:
            "Bạn muốn biết những trường hợp nào không thuộc phạm vi bảo hiểm. Việc tìm hiểu các điều khoản loại trừ giúp bạn hiểu rõ hơn giới hạn quyền lợi của sản phẩm.",
        },
      ],
      postMessage:
        "Hiểu đúng từng quyền lợi và điều kiện là cách để lựa chọn một điểm tựa phù hợp.",
      termsButtonLabel: "XEM QUY TẮC VÀ ĐIỀU KHOẢN CHÍNH THỨC",
      nextButtonLabel: "NHẬN MÀU – CHẠY TIẾP",
    },

    {
      id: 8,
      code: "08",
      chapterId: 4,
      chapterName: "Cân nhắc",
      theme: "studio",
      title: "Hoàn thiện bức tranh",
      colorName: "Tím Chủ Động",
      elementId: "brush_future",
      elementName: "Cây cọ vẽ & con đường tương lai",
      miniGameType: "brush_strokes",
      gateColor: "#927DB7",
      obstacles: ["paint_bucket", "ink_puddle"],
      lead:
        "Bạn đã đi qua những gam màu của ước mơ, nhịp sống, sức khỏe và sự chuẩn bị. Nhưng bức tranh ngày mai vẫn còn có thể được tô điểm thêm bằng những lựa chọn của chính bạn.",
      question:
        "Sau hành trình tìm hiểu này, điều gì sẽ giúp bạn tự tin hơn khi lựa chọn giải pháp bảo vệ sức khỏe?",
      options: [
        {
          key: "A",
          label: "Hiểu rõ hơn về sản phẩm bảo hiểm",
          shortLabel: "Hiểu rõ sản phẩm",
          symbol: "book",
          color: "#BBAAD2",
          feedback:
            "Bạn muốn có thêm thông tin đơn giản, dễ hiểu về quyền lợi, điều kiện và cách thức tham gia. Hãy bắt đầu từ việc tìm hiểu kỹ sản phẩm trước khi đưa ra quyết định.",
        },
        {
          key: "B",
          label: "Tìm được giải pháp phù hợp với khả năng tài chính",
          shortLabel: "Phù hợp tài chính",
          symbol: "wallet",
          color: "#927DB7",
          feedback:
            "Bạn quan tâm đến sự cân đối giữa mức phí và quyền lợi nhận được. Hãy cân nhắc nhu cầu thực tế cùng ngân sách hiện tại để lựa chọn phù hợp.",
        },
        {
          key: "C",
          label: "Kết hợp các giải pháp bảo vệ đang có",
          shortLabel: "Kết hợp bảo vệ",
          symbol: "layers",
          color: "#65518C",
          feedback:
            "Bạn muốn nhìn nhận việc bảo vệ sức khỏe một cách toàn diện hơn. Hãy rà soát BHYT, quyền lợi từ công ty, khoản tiết kiệm và những giải pháp bổ sung để có sự chuẩn bị phù hợp.",
        },
      ],
      postMessage:
        "Mỗi lựa chọn đều góp thêm một nét vẽ cho ngày mai. Điều quan trọng là bạn hiểu mình cần gì và chủ động lựa chọn điều phù hợp.",
      nextButtonLabel: "NHẬN MÀU CUỐI – VỀ ĐÍCH",
    },
  ],

  finalChoice: {
    lead:
      "Bạn đã thu thập đủ tám gam màu. Nhưng ngày mai sẽ mang sắc màu nào là do chính bạn lựa chọn. Hãy chọn cánh cổng đại diện cho điều bạn muốn ưu tiên trên chặng đường phía trước!",
    question: "Với hành trình phía trước, bạn muốn tô đậm điều gì nhất?",
    gates: [
      {
        id: "green",
        key: "A",
        title: "CỔNG XANH",
        subtitle: "Sắc xanh: Chăm mình tốt hơn",
        description:
          "Tôi muốn dành nhiều sự quan tâm hơn cho sức khỏe và những thói quen tích cực.",
        accentColor: "#63A375",
        accentSoft: "rgba(99, 163, 117, 0.28)",
        frameColor: "#4D8B60",
        feedback:
          "Một nét xanh được thêm vào! Hãy bắt đầu từ những thói quen nhỏ, dành thời gian chăm sóc bản thân và lắng nghe cơ thể mỗi ngày.",
        flipMessage:
          "Hãy bắt đầu từ việc chăm mình tốt hơn mỗi ngày. Bởi sức khỏe là gam màu quan trọng để bạn tiếp tục theo đuổi những điều mình yêu thích.",
      },
      {
        id: "red",
        key: "B",
        title: "CỔNG ĐỎ",
        subtitle: "Sắc đỏ: Tìm điểm tựa vững vàng",
        description:
          "Tôi muốn tìm hiểu sâu hơn về bảo hiểm sức khỏe và những giải pháp hỗ trợ tài chính.",
        accentColor: "#C84B55",
        accentSoft: "rgba(200, 75, 85, 0.24)",
        frameColor: "#A93B44",
        feedback:
          "Một nét đỏ được thêm vào! Hãy chủ động tìm hiểu những điểm tựa phù hợp để vững vàng hơn trước những điều ngoài dự tính.",
        flipMessage:
          "Hãy chủ động tìm hiểu những điểm tựa phù hợp để vững vàng hơn trước những điều ngoài dự tính.",
      },
      {
        id: "balanced",
        key: "C",
        title: "CỔNG SẮC MÀU",
        subtitle: "Sắc màu cân bằng: Vững vàng từ nhiều phía",
        description:
          "Tôi muốn kết hợp chăm sóc sức khỏe với sự chuẩn bị tài chính cho tương lai.",
        accentColor: "#E5A52F",
        accentSoft: "rgba(229, 165, 47, 0.24)",
        frameColor: "#7F6BA8",
        feedback:
          "Bạn đang kết hợp nhiều gam màu! Chăm sóc sức khỏe và chuẩn bị tài chính có thể song hành để tạo nên một hành trình vững vàng hơn.",
        flipMessage:
          "Chăm sóc sức khỏe và chuẩn bị tài chính là hai gam màu có thể song hành trên hành trình xây dựng cuộc sống như ý.",
      },
    ],
  },

  resultCopy: {
    mainTitle: "BỨC TRANH SỐNG NHƯ Ý",
    subTitle: "VỮNG VÀNG ĐIỂM TỰA – VẼ ĐỜI NHƯ Ý",
    leadParagraph:
      "Mỗi gam màu là một lựa chọn. Mỗi gam màu đại diện cho một điều bạn quan tâm, một điều bạn muốn chuẩn bị và một hướng đi bạn muốn lựa chọn cho tương lai.",
    closingParagraph:
      "Mỗi ngày đều mang đến những cơ hội để bạn theo đuổi ước mơ và viết tiếp câu chuyện của riêng mình. Hãy chăm sóc sức khỏe hôm nay và chủ động tìm hiểu những giải pháp bảo vệ phù hợp để hành trình ngày mai thêm vững vàng.",
    tagline: "Chăm mình hôm nay, tô sắc ngày mai.",
    ctaPrimary: "KHÁM PHÁ VITA – SỨC KHỎE NHƯ Ý",
    ctaDownload: "TẢI BỨC TRANH CỦA TÔI",
    ctaShare: "CHIA SẺ HÀNH TRÌNH",
  },
};
