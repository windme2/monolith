// Longer copy for each service page. Every string is an [English, Thai] pair.
type Pair = readonly [string, string];
type Item = readonly [Pair, Pair];

type ServiceDetail = {
  problems: readonly Item[];
  steps: readonly Item[];
  fit: Pair;
  faq: readonly Item[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "data-center": {
    problems: [
      [
        ["Capacity runs out early", "กำลังไฟหรือพื้นที่หมดเร็วกว่าที่คาด"],
        [
          "Power, cooling and rack space are often planned separately, so one becomes the limit before the others. We size all three against the same growth forecast.",
          "ไฟ ความเย็น และพื้นที่ตู้ rack มักวางแผนแยกกัน จนอย่างใดอย่างหนึ่งเต็มก่อน เราคำนวณทั้งสามอย่างจากแผนการเติบโตเดียวกัน",
        ],
      ],
      [
        ["Moves that put production at risk", "การย้ายระบบที่เสี่ยงต่อระบบจริง"],
        [
          "Cutovers nobody has rehearsed are a common cause of outages. We plan each move rack by rack, with a rollback for every step.",
          "การย้ายที่ไม่เคยซ้อมเป็นสาเหตุที่พบบ่อยของระบบล่ม เราวางแผนทีละตู้ พร้อมขั้นตอนย้อนกลับในทุกขั้น",
        ],
      ],
      [
        ["Cabling nobody can trace", "สายที่ไม่มีใครไล่เส้นทางได้"],
        [
          "Unlabelled paths slow every later change. We label, document and test each run before handover.",
          "สายที่ไม่มีป้ายทำให้ทุกการเปลี่ยนแปลงช้าลง เราติดป้าย จัดทำผัง และทดสอบทุกเส้นก่อนส่งมอบ",
        ],
      ],
    ],
    steps: [
      [
        ["Survey", "สำรวจ"],
        [
          "Measure power, cooling, floor loading and routes into the room.",
          "วัดกำลังไฟ ความเย็น น้ำหนักพื้น และเส้นทางเข้าห้อง",
        ],
      ],
      [
        ["Design", "ออกแบบ"],
        [
          "Rack layout, power paths, containment and fibre routes on one plan.",
          "ผัง rack เส้นทางไฟ การแยกทางลม และเส้นทางไฟเบอร์ในแผนเดียว",
        ],
      ],
      [
        ["Build and test", "ติดตั้งและทดสอบ"],
        [
          "Install, then test power loss, cooling failure and every link.",
          "ติดตั้ง แล้วทดสอบไฟดับ ระบบความเย็นขัดข้อง และทุกการเชื่อมต่อ",
        ],
      ],
      [
        ["Handover", "ส่งมอบ"],
        [
          "As-built drawings, test results and a runbook for your team.",
          "แบบตามจริง ผลการทดสอบ และคู่มือปฏิบัติงานสำหรับทีมของคุณ",
        ],
      ],
    ],
    fit: [
      "Suits organisations building a new room, expanding an existing one, or moving from an on-premises room to colocation or an edge site.",
      "เหมาะกับองค์กรที่สร้างห้องใหม่ ขยายห้องเดิม หรือย้ายจากห้องในสำนักงานไปยัง colocation หรือไซต์ Edge",
    ],
    faq: [
      [
        ["Can you work in a live room?", "ทำงานในห้องที่ใช้งานอยู่ได้หรือไม่"],
        [
          "Yes. We split the work into windows agreed with your operations team, each with its own rollback.",
          "ได้ เราแบ่งงานเป็นช่วงเวลาที่ตกลงกับทีมปฏิบัติการของคุณ และมีขั้นตอนย้อนกลับในแต่ละช่วง",
        ],
      ],
      [
        ["Do you supply the equipment?", "จัดหาอุปกรณ์ให้ด้วยหรือไม่"],
        [
          "We can specify and procure racks, power distribution and cooling, or design around equipment you already own.",
          "เราระบุและจัดหา rack ระบบจ่ายไฟ และระบบความเย็นให้ได้ หรือออกแบบรอบอุปกรณ์ที่คุณมีอยู่",
        ],
      ],
      [
        ["How is the design tested?", "ทดสอบแบบอย่างไร"],
        [
          "Before any workload moves in, we test the loss of a power path, a cooling failure and each fibre link, and share the results.",
          "ก่อนย้ายระบบเข้า เราทดสอบการสูญเสียเส้นทางไฟ ระบบความเย็นขัดข้อง และไฟเบอร์แต่ละเส้น แล้วส่งผลให้คุณ",
        ],
      ],
    ],
  },
  "core-networking": {
    problems: [
      [
        ["One failure takes a site offline", "จุดขัดข้องจุดเดียวทำให้สาขาใช้งานไม่ได้"],
        [
          "A single carrier or a single core switch means one fault stops the site. We design a second path and prove it switches over.",
          "ผู้ให้บริการเจ้าเดียวหรือ switch แกนกลางตัวเดียวทำให้ขัดข้องครั้งเดียวหยุดทั้งสาขา เราออกแบบเส้นทางที่สองและทดสอบการสลับให้เห็นจริง",
        ],
      ],
      [
        ["Traffic with no priority", "Traffic ที่ไม่มีลำดับความสำคัญ"],
        [
          "Video calls, backups and business apps compete for the same link. We route and prioritise by application.",
          "ประชุมวิดีโอ การสำรองข้อมูล และแอปธุรกิจแย่งใช้เส้นทางเดียวกัน เรากำหนดเส้นทางและลำดับความสำคัญตามแอปพลิเคชัน",
        ],
      ],
      [
        ["A network that grew without a plan", "เครือข่ายที่โตขึ้นโดยไม่มีแผน"],
        [
          "Years of additions leave undocumented switches and flat networks. We map what exists and bring it into one design.",
          "การเพิ่มต่อเติมหลายปีทิ้ง switch ที่ไม่มีเอกสารและเครือข่ายแบบแบน เราทำผังของเดิมแล้วจัดให้อยู่ในแบบเดียวกัน",
        ],
      ],
    ],
    steps: [
      [
        ["Map", "ทำผัง"],
        [
          "Document current links, devices, addressing and traffic.",
          "บันทึกการเชื่อมต่อ อุปกรณ์ ที่อยู่ IP และ traffic ปัจจุบัน",
        ],
      ],
      [
        ["Design", "ออกแบบ"],
        [
          "Core and branch topology, redundancy and routing policy.",
          "โครงสร้างแกนกลางและสาขา ความซ้ำซ้อน และนโยบายเส้นทาง",
        ],
      ],
      [
        ["Install and test", "ติดตั้งและทดสอบ"],
        [
          "Cable, configure, then pull a link to confirm failover.",
          "เดินสาย ตั้งค่า แล้วถอดสายเพื่อยืนยันการสลับสำรอง",
        ],
      ],
      [
        ["Hand over", "ส่งมอบ"],
        [
          "Diagrams, configurations and monitoring in place.",
          "ผังเครือข่าย ค่าที่ตั้งไว้ และระบบเฝ้าระวังพร้อมใช้งาน",
        ],
      ],
    ],
    fit: [
      "Suits companies with several offices, stores or plants, and teams opening new sites or replacing ageing switching.",
      "เหมาะกับบริษัทที่มีหลายสำนักงาน ร้านค้า หรือโรงงาน และทีมที่กำลังเปิดสถานที่ใหม่หรือเปลี่ยน switch รุ่นเก่า",
    ],
    faq: [
      [
        ["Do we need SD-WAN?", "จำเป็นต้องใช้ SD-WAN หรือไม่"],
        [
          "Not always. It helps when you have many sites and more than one link per site. We recommend it only where it solves a problem you have.",
          "ไม่เสมอไป จะมีประโยชน์เมื่อมีหลายสาขาและแต่ละแห่งมีมากกว่าหนึ่งเส้นทาง เราแนะนำเมื่อช่วยแก้ปัญหาที่คุณมีจริงเท่านั้น",
        ],
      ],
      [
        ["Can you keep the current vendor?", "ใช้ยี่ห้อเดิมต่อได้หรือไม่"],
        [
          "Yes. We design around equipment that is still supported and replace only what holds the network back.",
          "ได้ เราออกแบบรอบอุปกรณ์ที่ยังได้รับการสนับสนุน และเปลี่ยนเฉพาะส่วนที่เป็นข้อจำกัดของเครือข่าย",
        ],
      ],
      [
        ["How long does a branch take?", "ใช้เวลาต่อสาขานานเท่าไร"],
        [
          "Roughly 8 to 16 weeks per site, depending on cabling and carrier lead times. This is a planning range, not a promise.",
          "ประมาณ 8–16 สัปดาห์ต่อสถานที่ ขึ้นกับงานเดินสายและระยะเวลาของผู้ให้บริการ เป็นช่วงเวลาสำหรับวางแผน ไม่ใช่คำมั่นสัญญา",
        ],
      ],
    ],
  },
  "hybrid-cloud": {
    problems: [
      [
        ["Moving everything at once", "ย้ายทุกอย่างพร้อมกัน"],
        [
          "Big-bang migrations are hard to roll back. We move applications in groups, starting with a pilot.",
          "การย้ายครั้งเดียวทั้งหมดย้อนกลับยาก เราย้ายทีละกลุ่ม โดยเริ่มจากแอปนำร่อง",
        ],
      ],
      [
        ["Costs and access nobody controls", "ค่าใช้จ่ายและสิทธิ์ที่ไม่มีใครควบคุม"],
        [
          "Accounts multiply and permissions drift. We set up account structure, roles and tagging before workloads arrive.",
          "บัญชีเพิ่มขึ้นและสิทธิ์เริ่มเลอะเลือน เราวางโครงสร้างบัญชี บทบาท และการติดแท็กก่อนที่ระบบจะเข้ามา",
        ],
      ],
      [
        ["Old systems that cannot move yet", "ระบบเดิมที่ยังย้ายไม่ได้"],
        [
          "Some applications stay on site for years. We connect them privately to the cloud so both sides work together.",
          "บางแอปต้องอยู่ที่ไซต์อีกหลายปี เราเชื่อมต่อแบบส่วนตัวกับคลาวด์เพื่อให้สองฝั่งทำงานร่วมกันได้",
        ],
      ],
    ],
    steps: [
      [
        ["Assess", "ประเมิน"],
        [
          "List applications, dependencies and what each can tolerate.",
          "รวบรวมแอป ความเชื่อมโยง และสิ่งที่แต่ละระบบรับได้",
        ],
      ],
      [
        ["Foundation", "วางรากฐาน"],
        [
          "Accounts, networking, identity and a private link to site.",
          "บัญชี เครือข่าย ระบบยืนยันตัวตน และวงจรส่วนตัวถึงไซต์",
        ],
      ],
      [
        ["Pilot and migrate", "นำร่องและย้าย"],
        [
          "Move one application, rehearse the rollback, then the next group.",
          "ย้ายแอปหนึ่งตัว ซ้อมย้อนกลับ แล้วย้ายกลุ่มถัดไป",
        ],
      ],
      [
        ["Operate", "ดูแลต่อเนื่อง"],
        [
          "Repeatable Terraform builds and a review of cost and access.",
          "ชุดติดตั้งซ้ำด้วย Terraform และการทบทวนค่าใช้จ่ายและสิทธิ์",
        ],
      ],
    ],
    fit: [
      "Suits teams running virtual machines on site who want cloud capacity, or who must keep some data in-country while moving the rest.",
      "เหมาะกับทีมที่ใช้เครื่องเสมือนที่ไซต์และต้องการขีดความสามารถจากคลาวด์ หรือต้องเก็บข้อมูลบางส่วนในประเทศขณะย้ายส่วนที่เหลือ",
    ],
    faq: [
      [
        ["Which cloud do you work with?", "ทำงานกับคลาวด์เจ้าไหนบ้าง"],
        [
          "We design for AWS, Azure and Google Cloud, and for on-site VMware or Kubernetes. The choice follows your applications, not our preference.",
          "เราออกแบบสำหรับ AWS, Azure, Google Cloud และ VMware หรือ Kubernetes ที่ไซต์ โดยเลือกตามแอปของคุณ ไม่ใช่ตามความชอบของเรา",
        ],
      ],
      [
        ["Is a private link necessary?", "จำเป็นต้องมีวงจรส่วนตัวหรือไม่"],
        [
          "Not for every case. It helps when latency, bandwidth or data rules matter. We compare it with a VPN before recommending.",
          "ไม่ทุกกรณี จะช่วยเมื่อความหน่วง แบนด์วิดท์ หรือกฎเรื่องข้อมูลสำคัญ เราเทียบกับ VPN ก่อนแนะนำ",
        ],
      ],
      [
        ["What if a migration fails?", "ถ้าการย้ายล้มเหลวจะเป็นอย่างไร"],
        [
          "Every group has a rollback we rehearse before the move, so you can return to the previous state.",
          "ทุกกลุ่มมีขั้นตอนย้อนกลับที่ซ้อมก่อนย้ายจริง เพื่อให้กลับสู่สถานะเดิมได้",
        ],
      ],
    ],
  },
  "zero-trust": {
    problems: [
      [
        ["A flat network", "เครือข่ายแบบแบน"],
        [
          "When everything can reach everything, one compromised laptop reaches the servers. We split the network into zones by risk.",
          "เมื่อทุกเครื่องเข้าถึงกันได้หมด เครื่องที่ถูกโจมตีเครื่องเดียวก็ไปถึงเซิร์ฟเวอร์ เราแบ่งเครือข่ายเป็นโซนตามความเสี่ยง",
        ],
      ],
      [
        ["Admin accounts with too much access", "บัญชีผู้ดูแลที่มีสิทธิ์มากเกินไป"],
        [
          "Shared and permanent admin rights are a common way in. We move to named accounts, multi-factor sign-in and time-limited rights.",
          "สิทธิ์ผู้ดูแลที่ใช้ร่วมกันและถาวรเป็นช่องทางที่พบบ่อย เราเปลี่ยนเป็นบัญชีรายบุคคล การยืนยันหลายขั้น และสิทธิ์ที่มีเวลาจำกัด",
        ],
      ],
      [
        ["Logs nobody reads", "บันทึกเหตุการณ์ที่ไม่มีใครอ่าน"],
        [
          "Alerts are only useful if someone sees them. We send logs to one place and agree who responds and how.",
          "การแจ้งเตือนมีประโยชน์เมื่อมีคนเห็น เรารวมบันทึกไว้ที่เดียวและตกลงว่าใครตอบสนองอย่างไร",
        ],
      ],
    ],
    steps: [
      [
        ["Review", "ตรวจสอบ"],
        [
          "Who and what connects to which system today.",
          "ปัจจุบันใครและอะไรเชื่อมต่อกับระบบใดบ้าง",
        ],
      ],
      [
        ["Segment", "แบ่งโซน"],
        [
          "Firewalls and zones for users, servers, guests and devices.",
          "Firewall และโซนสำหรับผู้ใช้ เซิร์ฟเวอร์ แขก และอุปกรณ์",
        ],
      ],
      [
        ["Control access", "ควบคุมการเข้าถึง"],
        [
          "Identity, multi-factor sign-in and admin rights review.",
          "การยืนยันตัวตน การเข้าสู่ระบบหลายขั้น และการทบทวนสิทธิ์ผู้ดูแล",
        ],
      ],
      [
        ["Monitor and rehearse", "เฝ้าระวังและซ้อมรับมือ"],
        [
          "Connect logs to monitoring and run an incident exercise.",
          "เชื่อมบันทึกเข้าระบบเฝ้าระวังและซ้อมรับมือเหตุ",
        ],
      ],
    ],
    fit: [
      "Suits organisations that hold customer or patient data, work with regulators, or have grown to the point that nobody is sure who can reach what.",
      "เหมาะกับองค์กรที่เก็บข้อมูลลูกค้าหรือผู้ป่วย ทำงานกับหน่วยกำกับดูแล หรือโตจนไม่แน่ใจว่าใครเข้าถึงอะไรได้บ้าง",
    ],
    faq: [
      [
        [
          "Does zero trust mean replacing everything?",
          "Zero trust หมายถึงต้องเปลี่ยนทั้งหมดหรือไม่",
        ],
        [
          "No. It is an approach, applied step by step. We start with the systems that matter most and the accounts with the most power.",
          "ไม่ใช่ เป็นแนวทางที่ทำทีละขั้น เราเริ่มจากระบบที่สำคัญที่สุดและบัญชีที่มีอำนาจมากที่สุด",
        ],
      ],
      [
        ["Will it slow our staff down?", "จะทำให้พนักงานทำงานช้าลงหรือไม่"],
        [
          "We pilot with one team first and adjust rules before wider rollout, so everyday work is not interrupted.",
          "เราทดลองกับทีมเดียวก่อนและปรับกฎก่อนขยาย เพื่อไม่ให้งานประจำวันสะดุด",
        ],
      ],
      [
        ["Do you provide a security team?", "มีทีมเฝ้าระวังให้หรือไม่"],
        [
          "We can connect logs to your team or to a monitoring service. Round-the-clock response is covered under Managed IT Services.",
          "เราเชื่อมบันทึกเข้ากับทีมของคุณหรือบริการเฝ้าระวังได้ การตอบสนองตลอด 24 ชั่วโมงอยู่ในบริการดูแลระบบไอที",
        ],
      ],
    ],
  },
  "backup-recovery": {
    problems: [
      [
        ["Backups that were never restored", "สำรองข้อมูลแต่ไม่เคยกู้คืนจริง"],
        [
          "A backup is only proven when it restores. We run restore tests and record how long each takes.",
          "การสำรองข้อมูลพิสูจน์ได้เมื่อกู้คืนได้จริง เราทดสอบกู้คืนและบันทึกเวลาที่ใช้ในแต่ละระบบ",
        ],
      ],
      [
        ["Copies in the same place as the original", "สำเนาอยู่ที่เดียวกับต้นฉบับ"],
        [
          "Ransomware and site loss reach nearby copies too. We keep an isolated, unchangeable copy away from the main systems.",
          "Ransomware และเหตุที่ไซต์ไปถึงสำเนาที่อยู่ใกล้กันด้วย เราเก็บสำเนาแยกที่แก้ไขไม่ได้ไว้ห่างจากระบบหลัก",
        ],
      ],
      [
        ["No agreed recovery order", "ไม่มีลำดับกู้คืนที่ตกลงกัน"],
        [
          "During an outage, teams argue about what comes back first. We agree the order and target times beforehand.",
          "ตอนระบบล่ม ทีมมักเถียงกันว่าระบบไหนกลับก่อน เราตกลงลำดับและเป้าหมายเวลาไว้ล่วงหน้า",
        ],
      ],
    ],
    steps: [
      [
        ["Prioritise", "จัดลำดับ"],
        [
          "Rank systems and set recovery time and data-loss targets.",
          "จัดอันดับระบบและกำหนดเวลากู้คืนกับข้อมูลที่ยอมเสียได้",
        ],
      ],
      [
        ["Design", "ออกแบบ"],
        [
          "Copies, retention, isolation and where each copy lives.",
          "สำเนา ระยะเวลาเก็บ การแยกส่วน และตำแหน่งของแต่ละสำเนา",
        ],
      ],
      [
        ["Build", "ติดตั้ง"],
        [
          "Install backup and replication, then write the recovery steps.",
          "ติดตั้งระบบสำรองและการทำสำเนา แล้วเขียนขั้นตอนกู้คืน",
        ],
      ],
      [
        ["Rehearse", "ซ้อมกู้คืน"],
        [
          "Restore in a separate area and report the real times.",
          "กู้คืนในพื้นที่แยกและรายงานเวลาที่ใช้จริง",
        ],
      ],
    ],
    fit: [
      "Suits organisations that depend on a few critical systems, handle regulated data, or want proof that recovery works before they need it.",
      "เหมาะกับองค์กรที่พึ่งพาไม่กี่ระบบสำคัญ ดูแลข้อมูลที่อยู่ภายใต้กฎระเบียบ หรืออยากเห็นหลักฐานว่ากู้คืนได้ก่อนเกิดเหตุจริง",
    ],
    faq: [
      [
        ["How often should we rehearse?", "ควรซ้อมกู้คืนบ่อยแค่ไหน"],
        [
          "At least once a year for critical systems, and after any major change. We set the schedule with you.",
          "อย่างน้อยปีละครั้งสำหรับระบบสำคัญ และหลังการเปลี่ยนแปลงใหญ่ เรากำหนดตารางร่วมกับคุณ",
        ],
      ],
      [
        ["Can backups work with our cloud?", "ใช้กับคลาวด์ที่เรามีอยู่ได้หรือไม่"],
        [
          "Yes. We can back up on-site systems to the cloud, cloud workloads to a second region, or both.",
          "ได้ เราสำรองระบบที่ไซต์ขึ้นคลาวด์ สำรองงานบนคลาวด์ไปอีกภูมิภาค หรือทั้งสองแบบ",
        ],
      ],
      [
        ["What is an unchangeable copy?", "สำเนาที่แก้ไขไม่ได้คืออะไร"],
        [
          "A copy that cannot be edited or deleted for a set period, even by an administrator. It protects against ransomware and mistakes.",
          "สำเนาที่แก้ไขหรือลบไม่ได้ในช่วงเวลาที่กำหนด แม้โดยผู้ดูแลระบบ ช่วยป้องกัน ransomware และความผิดพลาด",
        ],
      ],
    ],
  },
  "physical-security": {
    problems: [
      [
        ["Blind spots and poor footage", "จุดอับและภาพที่ใช้ไม่ได้"],
        [
          "Cameras placed without a survey miss doors or record faces too small to use. We check angles and lighting on site.",
          "กล้องที่ติดโดยไม่สำรวจมักพลาดประตูหรือได้ภาพใบหน้าเล็กเกินไป เราตรวจมุมและแสงที่หน้างาน",
        ],
      ],
      [
        [
          "Video traffic slowing the office network",
          "ภาพวิดีโอทำให้เครือข่ายสำนักงานช้า",
        ],
        [
          "Cameras produce constant traffic. We put them on a separate network with the storage they need.",
          "กล้องส่งข้อมูลตลอดเวลา เราแยกไว้บนเครือข่ายของตัวเองพร้อมพื้นที่เก็บที่เพียงพอ",
        ],
      ],
      [
        ["Doors and cameras managed apart", "ประตูกับกล้องแยกกันบริหาร"],
        [
          "Access events are more useful next to the video. We link them and set who can view or export footage.",
          "เหตุการณ์ที่ประตูมีประโยชน์ขึ้นเมื่อดูคู่กับภาพ เราเชื่อมสองระบบและกำหนดว่าใครดูหรือส่งออกภาพได้",
        ],
      ],
    ],
    steps: [
      [
        ["Survey", "สำรวจ"],
        [
          "Walk the site: entrances, blind spots, lighting and cable routes.",
          "เดินสำรวจทางเข้า จุดอับ แสง และเส้นทางสาย",
        ],
      ],
      [
        ["Design", "ออกแบบ"],
        [
          "Camera positions, PoE budget, storage and retention period.",
          "ตำแหน่งกล้อง กำลังไฟ PoE พื้นที่จัดเก็บ และระยะเวลาเก็บภาพ",
        ],
      ],
      [
        ["Install", "ติดตั้ง"],
        [
          "Cameras, readers and recorder on a separate network.",
          "กล้อง เครื่องอ่านบัตร และเครื่องบันทึกบนเครือข่ายแยก",
        ],
      ],
      [
        ["Accept", "ตรวจรับ"],
        [
          "Check playback, door events and permissions with your team.",
          "ตรวจภาพย้อนหลัง เหตุการณ์ที่ประตู และสิทธิ์ร่วมกับทีมของคุณ",
        ],
      ],
    ],
    fit: [
      "Suits offices, warehouses, plants and buildings that need clear footage, controlled entry and a record they can retrieve quickly.",
      "เหมาะกับสำนักงาน คลังสินค้า โรงงาน และอาคารที่ต้องการภาพชัด การควบคุมการเข้าออก และบันทึกที่ค้นย้อนหลังได้เร็ว",
    ],
    faq: [
      [
        ["How long is footage kept?", "เก็บภาพไว้นานเท่าไร"],
        [
          "That depends on your policy and storage. We calculate storage from camera count and resolution so the period you choose is achievable.",
          "ขึ้นกับนโยบายของคุณและพื้นที่จัดเก็บ เราคำนวณจากจำนวนกล้องและความละเอียด เพื่อให้ระยะเวลาที่เลือกทำได้จริง",
        ],
      ],
      [
        ["Can we view it remotely?", "ดูจากภายนอกได้หรือไม่"],
        [
          "Yes, through secured remote access with named accounts. We avoid opening cameras directly to the internet.",
          "ได้ ผ่านการเข้าถึงระยะไกลที่ปลอดภัยด้วยบัญชีรายบุคคล เราไม่เปิดกล้องออกอินเทอร์เน็ตโดยตรง",
        ],
      ],
      [
        ["Do you handle privacy rules?", "ดูแลเรื่องความเป็นส่วนตัวด้วยหรือไม่"],
        [
          "We help set camera areas, notices and viewing rights. Legal advice on data protection should come from your own counsel.",
          "เราช่วยกำหนดพื้นที่กล้อง ป้ายแจ้ง และสิทธิ์การดูภาพ ส่วนคำปรึกษาทางกฎหมายด้านข้อมูลส่วนบุคคลควรมาจากที่ปรึกษาของคุณเอง",
        ],
      ],
    ],
  },
  "automation-aiops": {
    problems: [
      [
        ["Finding out from users", "รู้ปัญหาจากผู้ใช้ก่อนทีมไอที"],
        [
          "If staff report outages before your tools do, monitoring has gaps. We set alerts on what users actually feel.",
          "ถ้าพนักงานแจ้งก่อนที่เครื่องมือจะเตือน แปลว่าการเฝ้าระวังมีช่องว่าง เราตั้งการแจ้งเตือนตามสิ่งที่ผู้ใช้รู้สึกจริง",
        ],
      ],
      [
        ["Alerts with no owner", "การแจ้งเตือนที่ไม่มีเจ้าของ"],
        [
          "An alert nobody owns is noise. We agree severity levels, who is called, and when a problem is escalated.",
          "การแจ้งเตือนที่ไม่มีเจ้าของคือเสียงรบกวน เราตกลงระดับความรุนแรง ผู้ที่ถูกเรียก และเวลาที่ส่งต่อปัญหา",
        ],
      ],
      [
        ["Knowledge that lives in one person", "ความรู้ที่อยู่กับคนเดียว"],
        [
          "When the one expert is away, fixes stall. We write runbooks so any engineer on shift can act.",
          "เมื่อผู้เชี่ยวชาญคนเดียวไม่อยู่ งานแก้ปัญหาก็สะดุด เราเขียนคู่มือให้วิศวกรเวรคนไหนก็ลงมือได้",
        ],
      ],
    ],
    steps: [
      [
        ["Take over", "รับโอนงาน"],
        [
          "Inventory systems, contacts and current known issues.",
          "สำรวจระบบ ผู้ติดต่อ และปัญหาที่รู้อยู่แล้ว",
        ],
      ],
      [
        ["Monitor", "เฝ้าระวัง"],
        [
          "Dashboards, logs and alerts tied to the services you rely on.",
          "Dashboard บันทึก และการแจ้งเตือนที่ผูกกับบริการที่คุณพึ่งพา",
        ],
      ],
      [
        ["Respond", "ตอบสนอง"],
        [
          "Severity levels, on-call rota and escalation paths.",
          "ระดับความรุนแรง ตารางเวร และเส้นทางส่งต่อปัญหา",
        ],
      ],
      [
        ["Improve", "ปรับปรุง"],
        [
          "Monthly review of incidents and fixes that remove repeat causes.",
          "ทบทวนเหตุรายเดือนและแก้ที่ต้นเหตุที่เกิดซ้ำ",
        ],
      ],
    ],
    fit: [
      "Suits teams without round-the-clock cover, or those who want their own engineers focused on projects instead of night calls.",
      "เหมาะกับทีมที่ไม่มีคนเฝ้าตลอด 24 ชั่วโมง หรืออยากให้วิศวกรของตัวเองโฟกัสโครงการแทนการรับสายกลางคืน",
    ],
    faq: [
      [
        ["Is it really 24/7?", "ดูแลตลอด 24 ชั่วโมงจริงหรือไม่"],
        [
          "The service is built around an on-call rota. The exact hours and response targets are written into the agreement.",
          "บริการออกแบบรอบตารางเวร ชั่วโมงบริการและเป้าหมายการตอบสนองที่แน่ชัดจะระบุในสัญญา",
        ],
      ],
      [
        ["Can we keep our own team?", "ยังคงมีทีมของเราเองได้หรือไม่"],
        [
          "Yes. Many clients keep an internal team and use us for after-hours cover or for specific systems.",
          "ได้ ลูกค้าหลายรายมีทีมภายในและใช้เราดูแลนอกเวลาทำการหรือเฉพาะบางระบบ",
        ],
      ],
      [
        ["What do we get each month?", "แต่ละเดือนจะได้รับอะไร"],
        [
          "A report of incidents, response times, open risks and recommended fixes, reviewed with you.",
          "รายงานเหตุ เวลาตอบสนอง ความเสี่ยงที่ยังเปิดอยู่ และข้อเสนอแนะ โดยทบทวนร่วมกับคุณ",
        ],
      ],
    ],
  },
};
