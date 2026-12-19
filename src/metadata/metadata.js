
const currentStudy = {
  title: 'Ph.D. Student in Cybersecurity',
  organization: 'School of Cybersecurity, Korea University',
  period: 'Sep. 2023 – Present',
  contents: 'Advisor: Prof. Sangjin Lee'
};

module.exports = {
  name: 'Seungmin Yoon',
  initials: 'SY',
  title: '윤승민',
  profile: currentStudy,
  interests: ['Offensive security', 'Vulnerability research', 'Artificial intelligence'],
  email: 'smyoon99@korea.ac.kr',
  github: 'https://github.com/sunytony',
  experience: [
    {
      title: 'Cyber Operations Command',
      organization: 'Republic of Korea Armed Forces',
      period: 'Aug. 2022 – Present'
    },
    {
      title: '9th Best of Best',
      organization: 'Korea Information Technology Research Institute (KITRI)',
      period: 'Jul. 2020 – Mar. 2021',
      contents: 'Research topic: Client-Side Attack on Live Streaming Services Using Grid computing'
    }
  ],
  education: [
    currentStudy,
    {
      title: 'B.E. in Dept. of Cyber Defense',
      organization: 'Division of Information Security, Korea University',
      period: 'Mar. 2018 – Feb. 2022'
    },
    {
      title: 'Daejeon Science High School',
      period: 'Mar. 2015 – Feb. 2018'
    }
  ],
  awards: [
    {
      title: 'CyberNet 2026',
      organization: '1st place (team)',
      period: 'Oct. 2026',
      contents: 'Hosted by the Netherlands Defence Cyber Command (DCC)'
    },
    {
      title: 'Cyber Conflict Exercise (CCE 2023)',
      organization: '1st place, Public Sector Division (team)',
      period: 'Jul. 2023',
      contents: 'Hosted by the Republic of Korea’s National Intelligence Service (NIS)'
    }
  ],
  academicService: [
    {
      title: 'Reviewer',
      organization: 'The ACM Web Conference (WWW ’26)',
      period: '2026'
    }
  ],
  publication: [
    {
      header: 'PhishTraffic: Toward Robust Phishing Detection Using URL, Content, and Traffic Features',
      authors: 'Seungmin Yoon and Sangjin Lee',
      venue: 'IEEE Access',
      date: '2026',
      doi: '10.1109/ACCESS.2026.3764343',
      url: 'https://ieeexplore.ieee.org/document/11845794',
      skills: ['Encrypted traffic classification', 'machine learning', 'phishing detection', 'web security']
    },
    {
      header: 'Modulation Agnostic RF Fingerprinting for Physical Layer Device Verification',
      translation: '물리 계층 디바이스 검증을 위한 변조 방식에 무관한 RF Fingerprinting 기법 연구',
      authors: 'Seungmin Yoon, Sunjae Kim, and Wonjun Lee',
      venue: 'KIISE Korea Computer Congress 2023 (KIISE KCC 2023)',
      location: 'Jeju, Republic of Korea',
      date: 'June 2023',
      skills: ['Wireless', 'Security', 'RF fingerprinting']
    },
    {
      header: 'Client-Side Attack on Live-Streaming Services Using Grid Computing',
      authors: 'Suhwan Myeong, Sunhong Hwang, Seungmin Yoon, Taisic Yun, and Taiho Kim',
      venue: 'Hack In The Box Security Conference 2021 (HITBSecConf2021-Amsterdam)',
      location: 'Virtual',
      date: 'May 2021',
      skills: ['Security', 'Live Streaming']
    },
    {
      header: '그리드 컴퓨팅 기반 실시간 스트리밍 서비스의 보안 위험성 탐구',
      language: 'ko',
      authors: 'Taiho Kim, Taisic Yun, Seungmin Yoon, Suhwan Myeong, Sunhong Hwang, and Sangjin Lee',
      venue: "KIISC Conference on Information Security and Cryptography-Winter 2020 (KIISC CISC-W'20)",
      date: 'Nov. 2020',
      skills: ['Security', 'Live Streaming']
    }
  ]
};
