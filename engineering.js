window.ENGINEERING = [
  {
    en: "Hardware and placement",
    zh: "硬件与安装",
    rows: [
      ["Controller", "A USB-C powered ESP32-S3 runs the sensors, builds minute summaries and serves the dashboard directly to a browser.", "主控与供电", "ESP32-S3 主板通过 USB-C 供电，负责采集传感器数据、生成分钟汇总，并向浏览器提供监测网页。"],
      ["Adjustable mount", "The radar board and its carrier swivel together while the main enclosure stays fixed above the headboard.", "可调支架", "主控盒固定在床头上方，转动支架时，雷达板会随支架一起调整朝向。"],
      ["Example alignment", "The illustrated setup places the radar about 1 m above the mattress, angled down 45° toward the sleeper’s chest.", "安装示例", "示意图中，雷达位于床垫表面上方约 1 米，向下倾斜约 45°，对准睡眠者胸部。"],
      ["Radar connection", "The R60ABD1 sends digital reports over a serial link at 115,200 bit/s. The controller checks each frame for errors.", "雷达通信", "R60ABD1 通过 UART 串口以 115,200 bit/s 发送数据。主控逐帧检查长度、校验和与帧尾。"]
    ]
  },
  {
    en: "Radar and sleep estimates",
    zh: "雷达与睡眠估算",
    rows: [
      ["Contactless sensing", "The 60 GHz radar detects small chest movements in reflected waves to estimate breathing rate and heart rate without a camera.", "非接触感知", "60 GHz 毫米波雷达通过回波感知胸部细微起伏，估算呼吸频率和心率。整个过程无需摄像头。"],
      ["Rate updates", "The module typically reports heartbeats and breaths per minute about every 3 seconds. Live readings expire after 12 seconds.", "读数更新", "模组通常约每 3 秒更新一次心率和呼吸频率，单位均为次/分。超过 12 秒未更新的读数会从实时面板隐藏。"],
      ["Sleep stages", "The radar estimates awake, light sleep or deep sleep in roughly 10-minute blocks. The timeline marks time out of bed separately.", "睡眠分期", "雷达以约 10 分钟为一段，估算清醒、浅睡或深睡。时间轴单独标出离床时段。"],
      ["Movement", "Alongside presence and bed occupancy, the module can report turns and the proportion of each block spent in motion.", "体动记录", "除人体存在和在床状态外，模组还可上报每个分段内的翻身次数、大幅及小幅体动占比。"]
    ]
  },
  {
    en: "Room conditions and sound",
    zh: "环境与声音",
    rows: [
      ["BME280 sensor", "The board reads temperature (°C), relative humidity (% RH) and air pressure (hPa) about once per second over I²C.", "环境传感器 BME280", "主板约每秒通过 I²C 读取一次温度（°C）、相对湿度（% RH）和气压（hPa）。"],
      ["Temperature correction", "Firmware subtracts 10 °C to compensate for heat on this prototype board. Enclosure airflow can affect the estimate.", "板温补偿", "固件根据这块原型板的发热情况，将温度读数固定下调 10 °C。外壳通风条件会影响估算结果。"],
      ["Three microphones", "The ES7210 samples three microphone channels at 16 kHz with 16-bit resolution. The controller processes 200 ms at a time.", "三路麦克风", "ES7210 以 16 kHz、16 位精度采集三路麦克风信号。主控每次处理 200 毫秒的采样。"],
      ["Sound level", "The main dashboard shows relative digital levels in dBFS. A separate calibration tool can estimate sound pressure using a reference meter.", "声音强度", "主面板用 dBFS 表示相对数字电平。独立的校准工具可结合参考声级计估算声压级。"],
      ["Audio handling", "The controller briefly buffers microphone samples, sends levels and peak envelopes to the browser and saves no audio files.", "声音数据处理", "主控仅短暂缓存计算所需的采样，向浏览器发送电平和峰值包络，不保存录音文件。"]
    ]
  },
  {
    en: "How the timeline works",
    zh: "时间轴的生成方式",
    rows: [
      ["Live view", "The browser checks for updates about every 2 seconds. Each sensor reading keeps its own timestamp.", "实时面板", "浏览器约每 2 秒请求一次更新，各项读数保留独立的采样时间。"],
      ["Minute summaries", "The board groups readings by minute and counts each sample once. It averages sound energy and keeps the highest peak.", "分钟汇总", "主板按分钟汇总，各通道依据采样时间去重。声音按能量求平均，同时记录每分钟的最高峰值。"],
      ["Stage alignment", "The browser matches each minute’s midpoint to a radar report covering the preceding 10 minutes. Missing reports leave gaps.", "分期对齐", "浏览器将每条雷达报告对应到上报前约 10 分钟，再按每分钟的中点匹配分期。缺少报告的时段留空。"],
      ["Reading the charts", "Comparing movements, sound peaks and estimated stages shows when events coincided. The cause of a change remains uncertain.", "图表解读", "可对照体动、声音峰值和估计睡眠阶段，查看哪些变化同时发生。仅凭时间重合无法确定原因。"]
    ]
  },
  {
    en: "Local access and history",
    zh: "本地访问与历史记录",
    rows: [
      ["Connection", "A phone or computer can open the dashboard over 2.4 GHz Wi-Fi through a local router or the device hotspot.", "连接方式", "手机或电脑可以通过家庭路由器或设备热点，在 2.4 GHz Wi-Fi 网络内打开监测面板。"],
      ["Network access", "The prototype serves its dashboard over local HTTP. Other devices with network access may also be able to read the data.", "访问范围", "原型通过局域网 HTTP 提供网页。同一网络中可以访问主板的其他设备也可能查看这些数据。"],
      ["Onboard memory", "With the browser closed, the board still collects data. RAM holds 720 completed minutes, the current minute and 72 radar reports.", "板载内存", "关闭浏览器后，主板仍持续采集。内存最多保留 720 个完整分钟、当前分钟及最近 72 条雷达分段报告。"],
      ["History limits", "The 24-hour view can display up to 12 hours of onboard summaries. A restart or power loss clears this history.", "历史范围", "即使选择 24 小时视图，也只能查看最多约 12 小时的板载汇总。重启或断电会清空历史记录。"],
      ["CSV export", "History exports nine columns, including timestamps, sensor readings, stage estimates and data source. The detailed analysis view exports 30 columns.", "CSV 导出", "历史页可导出 9 列数据，包含时间、各项读数、估计分期和数据来源。详细分析页另可导出 30 列数据。"]
    ]
  },
  {
    en: "Prototype testing",
    zh: "原型测试进展",
    rows: [
      ["Mechanical fit", "The team 3D-printed the enclosure and tested how the electronics and adjustable radar mount fit together.", "结构验证", "团队已打印外壳，并用实物测试电路板、外壳与可调雷达支架的装配配合。"],
      ["Bench tests", "Short tests on the board confirmed radar communication, heart and breathing rate summaries, environmental readings and activity on all three microphone channels.", "短时实板测试", "短时测试已确认雷达通信、心率与呼吸的分钟汇总、环境读数，以及三路麦克风的信号更新。"],
      ["Firmware", "The prototype passed its startup checks after a signed wireless update to v1.7.3. Temperature summaries matched the exported CSV.", "固件验证", "原型通过无线签名升级至 v1.7.3，启动自检通过。实测温度的分钟均值与 CSV 导出结果一致。"],
      ["Next tests", "Full-night sleep staging and report accuracy still need validation. Room temperature estimates also need comparison against an independent thermometer.", "待验证项目", "整夜睡眠分期和报告准确性仍待验证，室温估计也需要用独立温度计进行对照。"]
    ]
  }
]
