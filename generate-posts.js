const fs = require('fs');
const path = require('path');

const TECH_POSTS = [
  [1, "Getting Started with Android Development", "A complete beginner's guide to building Android applications using Android Studio and Kotlin.", "Android development opens up a world of possibilities for creating mobile applications. This guide covers everything from setting up your development environment to publishing your first app on the Google Play Store."],
  [2, "Linux File System Explained", "Understanding the Linux directory structure from root to home, including key system directories.", "The Linux file system is a hierarchical structure that organizes all data on your system. Learning how it works is essential for effective system administration and daily use."],
  [3, "Best Linux Distros for Beginners in 2026", "Comparing Ubuntu, Linux Mint, Pop!_OS, and Zorin OS for newcomers to Linux.", "Choosing your first Linux distribution can be overwhelming. We compare the most beginner-friendly distros to help you make the right choice."],
  [4, "Custom Android ROMs: Complete Guide", "Everything you need to know about flashing custom ROMs on your Android device.", "Custom ROMs breathe new life into older devices and offer features beyond stock Android. This guide walks you through the entire process safely."],
  [5, "LineageOS: The King of Custom ROMs", "An in-depth look at the most popular Android custom ROM and its extensive features.", "LineageOS has become the go-to custom ROM for millions of users worldwide, offering a clean, bloat-free Android experience with regular updates."],
  [6, "One UI 7: Samsung's Android Skin Review", "Exploring the features and improvements in Samsung's latest One UI interface.", "Samsung's One UI continues to evolve with version 7, bringing refined design, improved multitasking, and powerful customization options."],
  [7, "MIUI 16: Xiaomi's Android Experience", "What's new in Xiaomi's custom Android skin and how it compares to stock Android.", "MIUI 16 introduces a host of new features including enhanced privacy controls, redesigned notification shade, and improved performance optimizations."],
  [8, "ColorOS 15: Oppo's Android Skin", "A detailed analysis of Oppo's ColorOS features, performance, and design language.", "ColorOS 15 brings a fresh design philosophy with smoother animations, better RAM management, and deep customization options for users."],
  [9, "Arch Linux: The DIY Distribution", "A comprehensive guide to installing and using the Arch Linux distribution.", "Arch Linux offers complete control over your system with its rolling release model and extensive documentation through the Arch Wiki."],
  [10, "Ubuntu 24.04 LTS: What's New", "Reviewing the latest Ubuntu long-term support release and its new features.", "Ubuntu 24.04 LTS brings enhanced security, updated packages, and improved hardware support for both desktop and server environments."],
  [11, "Linux Command Line Basics", "Essential terminal commands every Linux user should know for navigation and file management.", "Mastering the Linux command line is a superpower that enables efficient system management, automation, and troubleshooting."],
  [12, "AI in Android: Machine Learning on Mobile", "How artificial intelligence and machine learning are transforming the Android experience.", "From smart replies to camera enhancements, AI is revolutionizing how we interact with our Android devices on a daily basis."],
  [13, "Kali Linux: Ethical Hacking Distro", "Introduction to penetration testing and security auditing with Kali Linux tools.", "Kali Linux is the premier platform for security professionals, offering hundreds of pre-installed tools for vulnerability assessment and penetration testing."],
  [14, "Android Security Tips and Best Practices", "How to keep your Android device secure from malware, phishing, and other threats.", "Protecting your Android device requires a multi-layered approach combining built-in features, smart habits, and third-party security tools."],
  [15, "Linux vs Windows: Which OS is Best?", "A comprehensive comparison of Linux and Windows for different use cases and users.", "The eternal debate between Linux and Windows continues. We break down the strengths and weaknesses of each operating system for various scenarios."],
  [16, "Best Android Productivity Apps 2026", "Top applications to boost your productivity on Android devices this year.", "Your Android device can be a powerful productivity tool with the right apps. We've curated the best options for notes, tasks, calendars, and more."],
  [17, "Docker on Linux: Containerization Guide", "Getting started with Docker containers for application deployment and management.", "Docker has revolutionized software deployment by enabling consistent, isolated environments for applications across different Linux systems."],
  [18, "Fedora Linux: Features and Review", "What makes Fedora a cutting-edge Linux distribution for developers and enthusiasts.", "Fedora sits at the forefront of Linux innovation, often being the first to adopt new technologies while maintaining rock-solid stability."],
  [19, "Android 15 Features: Complete Overview", "Everything new in Android 15 from privacy enhancements to performance improvements.", "Android 15 introduces significant advancements in privacy, security, and user experience that reshape how we interact with our devices."],
  [20, "Linux Package Managers: APT, YUM, Pacman", "Understanding package management across different Linux distributions.", "Package managers are the backbone of Linux software installation, each with its own strengths and command syntax for managing applications."],
  [21, "Pixel Experience ROM: Pure Android", "Review of the Pixel Experience custom ROM that brings Pixel features to all devices.", "Pixel Experience delivers the look and feel of Google's Pixel devices to any compatible Android phone with timely updates."],
  [22, "Linux Server Administration Basics", "Managing Linux servers for beginners including user management and security.", "Linux powers the majority of web servers worldwide. Learning basic server administration is essential for anyone working with cloud infrastructure."],
  [23, "Best Android Camera Apps", "Top camera applications that enhance your Android photography experience.", "Your Android phone's camera can capture stunning photos with the right app. We review the best camera apps for every photography style."],
  [24, "Linux Networking Commands Guide", "Essential commands for network troubleshooting and configuration on Linux.", "Network troubleshooting is a critical skill for Linux users. These commands help diagnose connectivity issues and monitor network performance."],
  [25, "F-Droid: Open Source Android Apps", "Exploring the world of free and open source Android applications through F-Droid.", "F-Droid is the go-to repository for open source Android apps, offering privacy-focused alternatives to popular proprietary software."],
  [26, "Linux Gaming: Steam Proton and Wine", "How to play Windows games on Linux using compatibility layers and Proton.", "Linux gaming has come a long way thanks to Steam Proton and Wine, making thousands of Windows games playable on Linux."],
  [27, "Debian Linux: The Universal OS", "Why Debian remains one of the most stable and reliable Linux distributions available.", "Debian's commitment to stability and free software principles has made it the foundation for countless other distributions including Ubuntu."],
  [28, "Android Battery Optimization Tips", "Extend your Android device's battery life with these proven optimization techniques.", "Battery life is a top concern for Android users. These optimization tips can help you get the most out of every charge."],
  [29, "Linux Text Editors: Vim, Emacs, VS Code", "Comparing the most popular text editors available on Linux platforms.", "The choice of text editor on Linux is deeply personal. We compare the three most popular options to help you find your perfect match."],
  [30, "Termux: Linux Terminal on Android", "Running a full Linux environment on your Android device with the Termux app.", "Termux transforms your Android device into a portable Linux terminal, enabling development, scripting, and system administration on the go."]
];

const FINANCE_POSTS = [
  [31, "Introduction to Stock Trading", "Getting started with stock market trading for complete beginners.", "Stock trading offers opportunities for wealth building but requires knowledge, strategy, and discipline to succeed in the financial markets."],
  [32, "Cryptocurrency Trading Complete Guide", "Everything you need to know about trading cryptocurrencies safely and profitably.", "Cryptocurrency trading has exploded in popularity, offering 24/7 markets and high volatility that creates both opportunities and risks."],
  [33, "Bitcoin: The Original Cryptocurrency", "Understanding Bitcoin's technology, history, and long-term investment potential.", "Bitcoin revolutionized finance as the first decentralized digital currency, creating an entirely new asset class that has transformed global markets."],
  [34, "Ethereum and Smart Contracts", "How Ethereum revolutionized blockchain technology with smart contract functionality.", "Ethereum expanded blockchain beyond simple transactions by introducing programmable smart contracts that power decentralized applications."],
  [35, "Day Trading Strategies for Beginners", "Proven day trading strategies to start your journey in active trading.", "Day trading requires quick decision-making and solid strategies. Learn the fundamentals that successful day traders use consistently."],
  [36, "Technical Analysis: Chart Patterns", "Learning to read and interpret stock and crypto price charts effectively.", "Technical analysis helps traders predict price movements by studying chart patterns, trends, and historical market data."],
  [37, "Fundamental Analysis for Stocks", "Evaluating company financials to make informed long-term investment decisions.", "Fundamental analysis examines a company's financial health, competitive position, and growth potential to determine its true value."],
  [38, "Risk Management in Trading", "Protecting your trading capital with proper risk management techniques and position sizing.", "Risk management is the most important skill for any trader, as preserving capital allows you to stay in the game and capitalize on opportunities."],
  [39, "DeFi: Decentralized Finance Explained", "The future of finance built on blockchain technology without intermediaries.", "Decentralized Finance or DeFi is reshaping traditional financial services by eliminating intermediaries and enabling peer-to-peer transactions."],
  [40, "NFTs: Digital Assets and Collectibles", "Understanding the NFT market and the concept of digital ownership on blockchain.", "Non-fungible tokens have created a vibrant digital economy where art, music, and virtual goods can be genuinely owned and traded."],
  [41, "Forex Trading for Beginners", "Introduction to the foreign exchange currency trading market and its mechanics.", "The forex market is the largest financial market in the world, offering unique opportunities for traders who understand currency pairs and exchange rates."],
  [42, "Options Trading: Strategies and Risks", "Advanced options trading strategies and how to assess the associated risks.", "Options trading provides sophisticated strategies for hedging, income generation, and leveraged speculation in the financial markets."],
  [43, "Candlestick Patterns Complete Guide", "Mastering candlestick chart patterns for better trading decisions and market analysis.", "Candlestick patterns reveal market psychology and provide traders with visual signals about potential price movements and trend reversals."],
  [44, "Moving Averages in Technical Analysis", "Using moving average indicators to identify market trends and generate trading signals.", "Moving averages smooth out price data to help traders identify the direction of trends and potential support and resistance levels."],
  [45, "RSI and MACD Trading Indicators", "Understanding momentum indicators for precise entry and exit signals in trading.", "The Relative Strength Index and Moving Average Convergence Divergence are powerful indicators that help traders gauge market momentum."],
  [46, "Portfolio Diversification Strategies", "Building a balanced investment portfolio across different asset classes and sectors.", "Diversification is the cornerstone of smart investing, spreading risk across multiple assets to protect against market volatility."],
  [47, "Dollar-Cost Averaging Strategy", "The simple but effective investment strategy for building long-term wealth consistently.", "Dollar-cost averaging removes the stress of market timing by investing fixed amounts at regular intervals regardless of price."],
  [48, "Value Investing: Warren Buffett Way", "Warren Buffett's value investing principles and how to apply them to your portfolio.", "Value investing focuses on buying undervalued companies with strong fundamentals and holding them for long-term appreciation."],
  [49, "Growth Investing Strategies", "Identifying high-growth companies for potentially above-average investment returns.", "Growth investors seek companies with strong earnings growth potential, often in innovative sectors like technology and healthcare."],
  [50, "Dividend Investing for Passive Income", "Building a steady income stream through carefully selected dividend-paying stocks.", "Dividend investing provides regular income payments while offering potential for capital appreciation over the long term."],
  [51, "REITs: Real Estate Investment Trusts", "Investing in real estate without buying physical property through REITs.", "Real Estate Investment Trusts allow investors to participate in property markets with low minimums and daily liquidity."],
  [52, "Bonds: Fixed Income Investing", "Understanding government and corporate bond markets for stable returns.", "Bonds provide portfolio stability and regular income, making them essential for conservative investors and retirement planning."],
  [53, "ETFs vs Mutual Funds Comparison", "Comparing exchange-traded funds and mutual funds for different investment goals.", "ETFs and mutual funds both offer diversified exposure but differ in trading mechanics, fees, and tax efficiency."],
  [54, "Retirement Planning with 401k and IRA", "Planning for financial independence in retirement using tax-advantaged accounts.", "Smart retirement planning with 401k and IRA accounts can help you build substantial wealth with significant tax advantages."],
  [55, "Tax-Loss Harvesting Strategies", "Minimizing tax liability through strategic loss harvesting in your investment portfolio.", "Tax-loss harvesting is a powerful technique that uses investment losses to offset gains and reduce your overall tax burden."],
  [56, "Swing Trading: Capturing Market Swings", "Medium-term trading strategies for capturing market movements over days to weeks.", "Swing trading strikes a balance between day trading and long-term investing, capturing medium-term price movements."],
  [57, "Scalping: Fast Trading Strategy", "High-frequency trading techniques for capturing small price movements for quick profits.", "Scalping involves making dozens or hundreds of trades daily to profit from tiny price changes with high precision."],
  [58, "Algorithmic Trading with Python", "Building automated trading bots using Python programming and technical indicators.", "Algorithmic trading uses computer programs to execute trades based on predefined rules, removing emotion from trading decisions."],
  [59, "Trading Psychology: Master Emotions", "The mental game of trading and overcoming psychological biases that hurt performance.", "Controlling emotions like fear and greed is often harder than mastering technical analysis, yet it's crucial for trading success."],
  [60, "Stop Loss and Take Profit Strategies", "Setting effective exit points to protect your trades and lock in profits.", "Proper stop loss and take profit placement is essential for managing risk and ensuring consistent profitability in trading."],
  [61, "Leverage and Margin Trading Risks", "Understanding the risks and rewards of leveraged trading in financial markets.", "Leverage amplifies both gains and losses, making it a powerful tool that must be used with extreme caution and proper risk management."],
  [62, "Short Selling: Betting Against Market", "How short selling works and strategies for profiting from declining markets.", "Short selling allows traders to profit from falling prices by borrowing and selling assets with the intention of buying them back cheaper."],
  [63, "Market Making Strategies Explained", "How market makers provide liquidity and earn profits from the bid-ask spread.", "Market makers play a crucial role in financial markets by continuously quoting buy and sell prices to ensure trading liquidity."],
  [64, "Order Types: Market, Limit, Stop Loss", "Different order types in trading and when to use each one effectively.", "Understanding order types is fundamental to executing your trading strategy precisely and managing risk effectively."],
  [65, "Crypto Wallets: Hot vs Cold Storage", "Securing your cryptocurrency with proper wallet storage solutions and best practices.", "Choosing between hot and cold wallets depends on your trading frequency and security requirements for storing digital assets."],
  [66, "Blockchain Technology Beyond Crypto", "Real-world applications of blockchain technology across various industries.", "Blockchain's potential extends far beyond cryptocurrency into supply chain, healthcare, voting systems, and digital identity management."],
  [67, "Altcoins: Beyond Bitcoin and Ethereum", "Exploring alternative cryptocurrencies with unique features and investment potential.", "The cryptocurrency market extends far beyond Bitcoin with thousands of altcoins offering innovative technologies and use cases."],
  [68, "Solana: High-Speed Blockchain", "What makes Solana one of the fastest blockchain platforms for decentralized applications.", "Solana's innovative proof-of-history consensus enables thousands of transactions per second at minimal cost."],
  [69, "Cardano: Academic Blockchain", "Research-driven blockchain development approach and Cardano's unique features.", "Cardano distinguishes itself with peer-reviewed academic research and a methodical, scientific approach to blockchain development."],
  [70, "Polkadot: Interoperability Protocol", "How Polkadot enables different blockchain networks to communicate and share data.", "Polkadot's parachain architecture solves blockchain interoperability, allowing specialized chains to work together seamlessly."],
  [71, "Chainlink and Oracle Networks", "Bridging blockchain smart contracts with real-world data through decentralized oracles.", "Chainlink's oracle network enables smart contracts to securely interact with external data sources and real-world events."],
  [72, "Stablecoins: USDT, USDC, DAI", "Understanding stablecoins and their critical role in cryptocurrency markets and DeFi.", "Stablecoins provide the stability of fiat currency with the benefits of blockchain, serving as a cornerstone of crypto trading."],
  [73, "Yield Farming in DeFi", "Earning passive income through decentralized finance yield optimization strategies.", "Yield farming allows crypto holders to earn returns by providing liquidity to DeFi protocols, often with attractive APY rates."],
  [74, "Liquidity Pools and AMMs Explained", "How automated market makers and liquidity pools power decentralized exchanges.", "Automated Market Makers use mathematical formulas to price assets, enabling decentralized trading without traditional order books."],
  [75, "DAOs: Decentralized Organizations", "Community-run organizations governed by smart contracts and token-based voting.", "Decentralized Autonomous Organizations represent a new paradigm for collective decision-making and community governance."],
  [76, "Web3: The Future Internet", "Decentralized web technologies and their potential to reshape the internet as we know it.", "Web3 promises a decentralized internet where users control their data, identity, and digital assets without intermediaries."],
  [77, "Tokenomics: Token Value Analysis", "Evaluating cryptocurrency tokens through supply mechanics, utility, and incentive structures.", "Tokenomics analyzes how a cryptocurrency token's supply, distribution, and utility drive its long-term value and adoption."],
  [78, "Crypto Fundraising: ICO, IEO, IDO", "Different models of cryptocurrency fundraising and how they work.", "Crypto fundraising has evolved from ICOs to IEOs and IDOs, each offering different benefits and risks for investors."],
  [79, "Crypto Regulations Worldwide", "Global regulatory landscape for cryptocurrencies and how it affects traders and investors.", "Cryptocurrency regulation varies dramatically by country, affecting everything from trading access to tax obligations."],
  [80, "Crypto Tax Implications Guide", "Understanding tax obligations for cryptocurrency transactions and reporting requirements.", "Cryptocurrency taxation is complex and varies by jurisdiction, making proper record-keeping essential for compliance."],
  [81, "Bull Market vs Bear Market", "Identifying and trading in different market conditions and sentiment cycles.", "Understanding the characteristics of bull and bear markets helps traders adapt their strategies to prevailing market conditions."],
  [82, "Market Cycles in Cryptocurrency", "The four phases of crypto market cycles and how to navigate each one successfully.", "Cryptocurrency markets move in predictable cycles of accumulation, markup, distribution, and markdown that informed traders can leverage."],
  [83, "Fundamental Analysis for Crypto", "Evaluating cryptocurrency projects for long-term investment using fundamental metrics.", "Crypto fundamental analysis examines team quality, technology, adoption metrics, and tokenomics to assess project value."],
  [84, "On-Chain Analysis Tools", "Using blockchain data metrics and on-chain analysis for better trading decisions.", "On-chain analysis provides unique insights into market behavior by examining transaction data, wallet activity, and network health."],
  [85, "Trading Bots: Automation in Crypto", "Building and deploying automated crypto trading bots for 24/7 market participation.", "Trading bots automate strategy execution, removing emotional bias and enabling round-the-clock market monitoring."],
  [86, "Cryptocurrency Mining Explained", "The process of mining cryptocurrencies and how it secures blockchain networks.", "Cryptocurrency mining validates transactions and secures networks while introducing new coins into circulation through computational work."],
  [87, "Proof of Work vs Proof of Stake", "Comparing major blockchain consensus mechanisms and their environmental impact.", "The shift from Proof of Work to Proof of Stake represents a major evolution in blockchain consensus, improving scalability and energy efficiency."],
  [88, "Layer 2 Solutions: Scaling Ethereum", "Layer 2 scaling technologies that improve Ethereum's throughput and reduce fees.", "Layer 2 solutions like Optimistic Rollups and zk-Rollups are essential for scaling Ethereum to handle global transaction volumes."],
  [89, "Cross-Chain Bridges Explained", "Moving assets seamlessly between different blockchain networks using cross-chain bridges.", "Cross-chain bridges enable interoperability between blockchains, allowing assets and data to move freely across different networks."],
  [90, "Metaverse: Virtual Economies", "Economic opportunities and digital assets in the growing metaverse ecosystem.", "The metaverse creates new economic frontier where virtual land, goods, and services are traded in immersive digital environments."],
  [91, "Crypto Security Best Practices", "Essential security measures for protecting your cryptocurrency assets from theft.", "Cryptocurrency security requires vigilance across multiple fronts including wallet security, phishing awareness, and exchange safety."],
  [92, "Avoiding Crypto Scams", "Common cryptocurrency scams and proven strategies to protect yourself from fraud.", "The crypto space attracts scammers who use increasingly sophisticated methods to separate investors from their funds."],
  [93, "Privacy Coins: Monero and Zcash", "Anonymous cryptocurrency transaction technologies that protect user privacy.", "Privacy coins use advanced cryptography to obscure transaction details, offering financial privacy that Bitcoin cannot provide."],
  [94, "Enterprise Blockchain Solutions", "How businesses and corporations are adopting blockchain technology for operations.", "Enterprise blockchain adoption is accelerating across industries from supply chain management to financial services and healthcare."],
  [95, "CBDCs: Central Bank Digital Currencies", "Government-issued digital currencies and their potential impact on the financial system.", "Central Bank Digital Currencies represent the next evolution of money, combining digital convenience with government backing."],
  [96, "Smart Contract Security Audits", "Ensuring blockchain smart contract code safety through professional security audits.", "Smart contract audits are essential for identifying vulnerabilities before malicious actors can exploit them in DeFi protocols."],
  [97, "DeFi Insurance Protocols", "Protecting your DeFi investments with decentralized insurance coverage options.", "DeFi insurance protocols provide protection against smart contract failures, hacks, and other risks in decentralized finance."],
  [98, "NFT Utility Beyond Digital Art", "Practical applications of NFTs beyond collectibles and digital artwork.", "NFTs are finding real-world utility in ticketing, identity verification, supply chain tracking, and intellectual property management."],
  [99, "Crypto Derivatives Trading", "Futures, options, and perpetual contracts in the cryptocurrency derivatives market.", "Crypto derivatives allow traders to speculate on price movements without owning the underlying assets, offering leverage and hedging tools."],
  [100, "Financial Independence Through Crypto", "Building long-term wealth with strategic cryptocurrency investment and portfolio management.", "Cryptocurrency offers a unique path to financial independence through disciplined investing, compounding returns, and emerging market opportunities."]
];

const ALL_POSTS = [...TECH_POSTS, ...FINANCE_POSTS];

const sections = {
  tech_intros: [
    "In the rapidly evolving landscape of technology, ",
    "Technology enthusiasts and professionals alike are increasingly turning their attention to ",
    "The world of open source and mobile technology continues to expand, and ",
    "Modern computing has been transformed by advancements in ",
    "Understanding the fundamentals of "
  ],
  tech_mids: [
    " plays a crucial role in modern computing infrastructure",
    " represents a significant milestone in technological evolution",
    " offers users unprecedented control and flexibility",
    " continues to shape how we interact with digital systems",
    " has become an essential topic for anyone in the tech space"
  ],
  finance_intros: [
    "In the dynamic world of financial markets, ",
    "Investors and traders around the globe are focusing on ",
    "The financial landscape continues to evolve, and ",
    "Building wealth through smart investing requires understanding ",
    "Market participants increasingly recognize the importance of "
  ],
  finance_mids: [
    " represents a key opportunity in modern portfolio management",
    " has become an essential concept for market participants",
    " offers unique advantages for wealth building and preservation",
    " continues to gain traction among sophisticated investors",
    " is reshaping how we think about asset allocation"
  ],
  conclusions: [
    "As the landscape continues to evolve, staying informed about developments in this area will be crucial for making sound decisions.",
    "Whether you're a beginner or an experienced professional, understanding this topic is essential for success in today's environment.",
    "The future holds exciting possibilities as technology and markets continue to develop and mature over time.",
    "Taking the time to learn about these concepts will pay dividends in your personal and professional growth.",
    "Continued education and practical experience are the keys to mastering this important subject area."
  ]
};

const sectionTitles = [
  ["What You Need to Know", "Key Features and Benefits", "Getting Started", "Tips and Best Practices"],
  ["Understanding the Basics", "Core Concepts", "Practical Applications", "Advanced Considerations"],
  ["An Overview", "Why It Matters", "How to Get Involved", "Future Outlook"],
  ["The Fundamentals", "Key Aspects to Consider", "Implementation Guide", "Common Challenges"],
  ["Background and Context", "Essential Knowledge", "Practical Steps", "Looking Ahead"]
];

function generateContent(id, title, category, desc) {
  const isTech = category === 'tech';
  const introPool = isTech ? sections.tech_intros : sections.finance_intros;
  const midPool = isTech ? sections.tech_mids : sections.finance_mids;
  const introIdx = (id * 3) % introPool.length;
  const midIdx = (id * 7) % midPool.length;
  const conIdx = (id * 5) % sections.conclusions.length;
  const secIdx = (id * 2) % sectionTitles.length;
  
  const intro = introPool[introIdx] + title + midPool[midIdx] + ". " + desc.split('.')[0] + " is more relevant than ever in 2026, offering new opportunities for those who take the time to understand its nuances and applications.";
  
  const secTitle1 = sectionTitles[secIdx][0];
  const secTitle2 = sectionTitles[secIdx][1];
  const secTitle3 = sectionTitles[secIdx][2];
  
  const ad = `<!-- BEGIN AADS AD UNIT 2438703 -->
<div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
          <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                            style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
        </div>
<!-- END AADS AD UNIT 2438703 -->`;

  const section1 = `${secTitle1}: When exploring ${title}, it's important to understand the foundational concepts that make this topic significant. ${isTech ? 'The technical architecture and design principles behind this technology ensure robust performance and reliability in real-world scenarios.' : 'Market dynamics and economic principles drive the behavior of this asset class, creating opportunities for informed participants.'} Whether you are a beginner or have some experience in ${isTech ? 'technology' : 'finance'}, grasping these fundamentals will provide a solid foundation for further exploration.`;
  
  const section2 = `${secTitle2}: The practical benefits of understanding ${title} extend well beyond basic knowledge. ${isTech ? 'Users who master this technology gain significant advantages in productivity, security, and overall system efficiency.' : 'Investors who understand these concepts can make more informed decisions, manage risk better, and identify opportunities others miss.'} Real-world applications demonstrate the value of this knowledge across various scenarios and use cases.`;
  
  const section3 = `${secTitle3}: Taking the first steps with ${title} requires the right approach and mindset. ${isTech ? 'Start by setting up your environment and experimenting with basic configurations before moving to advanced features.' : 'Begin with thorough research and education before committing capital, and always practice proper risk management.'} The journey of learning is ongoing, and each step builds upon previous knowledge to create expertise over time.`;
  
  const conclusion = sections.conclusions[conIdx];

  const headerGradient = isTech 
    ? `linear-gradient(135deg, #6750A4, #7D5260)` 
    : `linear-gradient(135deg, #006D40, #004D30)`;
  
  const imgGradient1 = isTech
    ? `linear-gradient(135deg, #EADDFF, #D0BCFF)`
    : `linear-gradient(135deg, #D7FFE0, #A0D8B0)`;

  const imgGradient2 = isTech
    ? `linear-gradient(135deg, #D0BCFF, #B69DF8)`
    : `linear-gradient(135deg, #A0D8B0, #70B880)`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - AndroNux</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    :root{
      --primary:#6750A4;--on-primary:#fff;--primary-container:#EADDFF;--on-primary-container:#21005D;
      --secondary:#625B71;--surface:#FFFBFE;--on-surface:#1C1B1F;--surface-variant:#E7E0EC;
      --on-surface-variant:#49454F;--outline:#79747E;--elevation1:0 1px 3px 1px rgba(0,0,0,0.15);
      --elevation2:0 2px 6px 2px rgba(0,0,0,0.15);--radius:16px;--transition:0.3s cubic-bezier(0.4,0,0.2,1)
    }
    body{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:#F5F0FF;color:var(--on-surface);line-height:1.6}
    .post-header{background:${headerGradient};color:#fff;padding:60px 24px 40px;text-align:center;position:relative;overflow:hidden}
    .post-header::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%);animation:float 8s ease-in-out infinite}
    @keyframes float{0%,100%{transform:translate(0,0)}50%{transform:translate(-30px,-30px)}}
    .post-header h1{font-size:clamp(1.5rem,4vw,2.2rem);font-weight:700;margin-bottom:8px;position:relative}
    .post-header .meta{font-size:0.9rem;opacity:0.9;position:relative}
    .container{max-width:800px;margin:0 auto;padding:24px 16px}
    .featured-img{width:100%;height:220px;border-radius:var(--radius);background:${imgGradient1};margin-bottom:24px;display:flex;align-items:center;justify-content:center;font-size:3rem;animation:pulse 4s ease-in-out infinite}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.7}}
    .content-section{margin-bottom:28px;background:#fff;padding:24px;border-radius:var(--radius);box-shadow:var(--elevation1);transition:transform var(--transition),box-shadow var(--transition)}
    .content-section:hover{transform:translateY(-2px);box-shadow:var(--elevation2)}
    .content-section h2{color:var(--primary);font-size:1.2rem;margin-bottom:12px;font-weight:600}
    .content-section p{color:var(--on-surface-variant);font-size:0.95rem;margin-bottom:8px}
    .img-placeholder{width:100%;height:160px;border-radius:12px;background:${imgGradient2};margin:20px 0;display:flex;align-items:center;justify-content:center;font-size:2.5rem}
    .ad-wrapper{margin:28px 0;padding:16px;background:var(--surface-variant);border-radius:var(--radius);text-align:center}
    .back-link{display:inline-flex;align-items:center;gap:8px;color:var(--primary);text-decoration:none;font-weight:500;padding:12px 24px;border-radius:40px;transition:background var(--transition);margin-bottom:16px}
    .back-link:hover{background:var(--primary-container)}
    footer{background:var(--primary);color:#fff;text-align:center;padding:32px 16px;margin-top:40px}
    footer p{opacity:0.9;font-size:0.9rem;margin-top:8px}
    @media(max-width:600px){.post-header{padding:40px 16px 28px}.container{padding:16px 12px}.content-section{padding:16px}}
  </style>
</head>
<body>
  <a href="../index.html" class="back-link" style="position:absolute;top:16px;left:16px;background:rgba(255,255,255,0.2);color:#fff">&larr; Back to Home</a>
  <header class="post-header">
    <h1>${title}</h1>
    <div class="meta">${isTech ? '📱 Tech' : '💰 Finance'} &bull; May 24, 2026 &bull; By AndroNux Team</div>
  </header>
  <div class="container">
    <div class="featured-img">${isTech ? '&#9881;' : '&#36;'}</div>
    
    ${ad}

    <div class="content-section">
      <p>${intro}</p>
    </div>
    
    ${ad}

    <div class="content-section">
      <h2>${secTitle1}</h2>
      <p>${section1}</p>
    </div>
    
    <div class="img-placeholder">${isTech ? '&#9881;' : '&#36;'}</div>
    
    ${ad}

    <div class="content-section">
      <h2>${secTitle2}</h2>
      <p>${section2}</p>
    </div>
    
    ${ad}

    <div class="content-section">
      <h2>${secTitle3}</h2>
      <p>${section3}</p>
    </div>
    
    <div class="content-section" style="background:var(--primary-container)">
      <h2 style="color:var(--on-primary-container)">Conclusion</h2>
      <p style="color:var(--on-primary-container)">${conclusion}</p>
    </div>
    
    ${ad}
  </div>
  <footer>
    <p>&copy; 2026 AndroNux. All rights reserved. | <a href="../index.html" style="color:#fff;opacity:0.8">Home</a></p>
  </footer>
<script>
(function(){setTimeout(function(){var p=document.createElement('div');p.id='adPopup';p.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999999;display:flex;align-items:center;justify-content:center;';
p.innerHTML='<div style=\"background:#fff;padding:30px;border-radius:16px;max-width:400px;width:90%;text-align:center;position:relative;box-shadow:0 10px 40px rgba(0,0,0,0.3);\">'+
'<button onclick=\"this.parentElement.parentElement.remove()\" style=\"position:absolute;top:8px;right:12px;border:none;background:none;font-size:28px;cursor:pointer;color:#666;\">&times;</button>'+
'<h3 style=\"margin-bottom:8px;color:#1C1B1F;\">Support AndroNux</h3>'+
'<p style=\"color:#666;font-size:0.85rem;margin-bottom:16px;\">Please support us by visiting our sponsors</p>'+
'<!-- BEGIN AADS AD UNIT 2438703 --><div id=\"frame\" style=\"width:100%;margin:auto;position:relative;z-index:99998;\"><iframe data-aa=\"2438703\" src=\"//acceptable.a-ads.com/2438703/?size=Adaptive\" style=\"border:0;padding:0;width:70%;height:auto;overflow:hidden;display:block;margin:auto\"></iframe></div><!-- END AADS AD UNIT 2438703 -->'+
'</div>';document.body.appendChild(p)},3000)})();
</script>
</body>
</html>`;
  
  return html;
}

function generateIndexHTML(posts) {
  const postsJSON = JSON.stringify(posts.map(p => [p[0], p[1], p[2], p[0] < 31 ? 'tech' : 'finance']));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AndroNux - Android, Linux, Tech & Finance Blog</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    :root{
      --primary:#6750A4;--on-primary:#fff;--primary-container:#EADDFF;--on-primary-container:#21005D;
      --secondary:#625B71;--on-secondary:#fff;--secondary-container:#E8DEF8;--on-secondary-container:#1D192B;
      --tertiary:#7D5260;--surface:#FFFBFE;--on-surface:#1C1B1F;--surface-variant:#E7E0EC;
      --on-surface-variant:#49454F;--outline:#79747E;--outline-variant:#CAC4D0;
      --elevation1:0 1px 3px 1px rgba(0,0,0,0.15),0 1px 2px 0 rgba(0,0,0,0.3);
      --elevation2:0 2px 6px 2px rgba(0,0,0,0.15),0 1px 2px 0 rgba(0,0,0,0.3);
      --elevation3:0 4px 8px 3px rgba(0,0,0,0.15),0 1px 3px 0 rgba(0,0,0,0.3);
      --radius:16px;--radius-sm:12px;--transition:0.3s cubic-bezier(0.4,0,0.2,1)
    }
    html{scroll-behavior:smooth}
    body{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:#F5F0FF;color:var(--on-surface);min-height:100vh}
    ::-webkit-scrollbar{width:8px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:var(--outline-variant);border-radius:4px}
    ::-webkit-scrollbar-thumb:hover{background:var(--outline)}
    header{
      background:linear-gradient(135deg,#6750A4 0%,#7D5260 50%,#B69DF8 100%);
      color:#fff;padding:80px 24px 48px;text-align:center;position:relative;overflow:hidden
    }
    header::before{
      content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;
      background:radial-gradient(circle at 30% 50%,rgba(255,255,255,0.08) 0%,transparent 50%),
                 radial-gradient(circle at 70% 50%,rgba(255,255,255,0.05) 0%,transparent 50%);
      animation:headerFloat 12s ease-in-out infinite
    }
    @keyframes headerFloat{0%,100%{transform:translate(0,0) rotate(0deg)}33%{transform:translate(20px,-20px) rotate(1deg)}66%{transform:translate(-20px,10px) rotate(-1deg)}}
    header h1{
      font-size:clamp(2.2rem,6vw,3.5rem);font-weight:700;position:relative;
      text-shadow:0 2px 10px rgba(0,0,0,0.2);letter-spacing:-1px;animation:fadeInDown 0.8s ease
    }
    header p{font-size:clamp(1rem,2vw,1.2rem);opacity:0.9;margin-top:8px;position:relative;animation:fadeInUp 0.8s ease 0.2s both}
    @keyframes fadeInDown{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeInUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
    .search-wrapper{
      max-width:560px;margin:28px auto 0;position:relative;animation:fadeInUp 0.8s ease 0.4s both
    }
    .search-wrapper input{
      width:100%;padding:16px 20px 16px 52px;border:none;border-radius:40px;
      font-size:1rem;background:rgba(255,255,255,0.95);color:var(--on-surface);
      box-shadow:0 4px 20px rgba(0,0,0,0.15);outline:none;transition:var(--transition)
    }
    .search-wrapper input:focus{box-shadow:0 6px 30px rgba(0,0,0,0.25);transform:scale(1.02)}
    .search-wrapper input::placeholder{color:var(--on-surface-variant)}
    .search-icon{
      position:absolute;left:18px;top:50%;transform:translateY(-50%);font-size:1.2rem;
      color:var(--on-surface-variant);pointer-events:none
    }
    .ad-banner{padding:20px 16px;background:var(--surface);margin:0}
    .container{max-width:1200px;margin:0 auto;padding:24px 16px}
    .section-header{
      display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;
      gap:16px;margin-bottom:28px;animation:fadeInUp 0.8s ease
    }
    .section-header h2{font-size:1.5rem;font-weight:600;color:var(--on-surface)}
    .filters{display:flex;gap:8px;flex-wrap:wrap}
    .filter-btn{
      padding:8px 20px;border:1px solid var(--outline-variant);border-radius:40px;
      background:var(--surface);color:var(--on-surface-variant);cursor:pointer;
      font-size:0.9rem;font-weight:500;transition:var(--transition);font-family:inherit
    }
    .filter-btn:hover{background:var(--surface-variant)}
    .filter-btn.active{
      background:var(--primary);color:var(--on-primary);border-color:var(--primary);
      box-shadow:0 2px 8px rgba(103,80,164,0.3)
    }
    .filter-btn span{font-size:0.8rem;opacity:0.7}
    .filter-btn.active span{opacity:0.9}
    .blog-grid{
      display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));
      gap:20px;margin-bottom:32px
    }
    @keyframes cardAppear{from{opacity:0;transform:translateY(30px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}
    .post-card{
      background:var(--surface);border-radius:var(--radius);overflow:hidden;
      box-shadow:var(--elevation1);transition:transform var(--transition),box-shadow var(--transition);
      cursor:default;opacity:0;animation:cardAppear 0.5s ease forwards
    }
    .post-card:hover{transform:translateY(-6px);box-shadow:var(--elevation3)}
    .card-image{
      height:160px;position:relative;overflow:hidden;
      display:flex;align-items:center;justify-content:center;font-size:2.5rem
    }
    .card-image.tech{background:linear-gradient(135deg,#6750A4,#7D5260)}
    .card-image.finance{background:linear-gradient(135deg,#006D40,#004D30)}
    .card-category{
      position:absolute;top:12px;left:12px;padding:4px 12px;border-radius:40px;
      font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.5px
    }
    .card-category.tech{background:rgba(255,255,255,0.2);color:#fff;backdrop-filter:blur(4px)}
    .card-category.finance{background:rgba(255,255,255,0.2);color:#fff;backdrop-filter:blur(4px)}
    .card-body{padding:16px 20px 20px}
    .card-title{
      font-size:1.05rem;font-weight:600;margin-bottom:8px;color:var(--on-surface);
      display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden
    }
    .card-desc{
      font-size:0.88rem;color:var(--on-surface-variant);line-height:1.5;
      display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;
      margin-bottom:14px
    }
    .card-link{
      display:inline-flex;align-items:center;gap:6px;color:var(--primary);
      text-decoration:none;font-weight:500;font-size:0.9rem;transition:gap var(--transition)
    }
    .card-link:hover{gap:12px}
    .no-results{text-align:center;padding:60px 20px;color:var(--on-surface-variant);grid-column:1/-1}
    .no-results h3{font-size:1.3rem;margin-bottom:8px;color:var(--on-surface)}
    footer{
      background:var(--primary);color:#fff;text-align:center;padding:40px 16px 24px
    }
    footer p{opacity:0.8;font-size:0.88rem;margin-top:16px}
    footer a{color:#fff;text-decoration:none;opacity:0.8;transition:opacity var(--transition)}
    footer a:hover{opacity:1}
    .footer-links{display:flex;justify-content:center;gap:20px;flex-wrap:wrap;margin-bottom:12px}
    .footer-links a{font-size:0.9rem}
    @media(max-width:768px){
      header{padding:56px 16px 36px}
      .blog-grid{grid-template-columns:1fr}
      .section-header{flex-direction:column;align-items:flex-start}
    }
    @media(max-width:480px){
      .blog-grid{gap:14px}
      .card-body{padding:14px 16px 18px}
      .filters{gap:6px}
      .filter-btn{padding:6px 14px;font-size:0.82rem}
    }
    .post-count{color:var(--on-surface-variant);font-size:0.9rem;margin-bottom:8px}
  </style>
</head>
<body>
  <header>
    <h1>AndroNux</h1>
    <p>Exploring Android, Linux, Technology &amp; Finance</p>
    <div class="search-wrapper">
      <span class="search-icon">&#x1F50D;</span>
      <input type="text" id="searchInput" placeholder="Search 100+ articles..." autocomplete="off">
    </div>
  </header>

  <div class="ad-banner">
    <!-- BEGIN AADS AD UNIT 2438703 -->
    <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
      <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                        style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
    </div>
    <!-- END AADS AD UNIT 2438703 -->
  </div>

  <div class="ad-banner">
    <!-- BEGIN AADS AD UNIT 2438703 -->
    <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
      <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                        style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
    </div>
    <!-- END AADS AD UNIT 2438703 -->
  </div>

  <div class="ad-banner">
    <!-- BEGIN AADS AD UNIT 2438703 -->
    <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
      <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                        style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
    </div>
    <!-- END AADS AD UNIT 2438703 -->
  </div>

  <div class="ad-banner">
    <!-- BEGIN AADS AD UNIT 2438703 -->
    <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
      <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                        style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
    </div>
    <!-- END AADS AD UNIT 2438703 -->
  </div>

  <main>
    <div class="container">
      <div class="ad-banner" style="background:transparent;padding:12px 0">
        <!-- BEGIN AADS AD UNIT 2438703 -->
        <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
          <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                            style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
        </div>
        <!-- END AADS AD UNIT 2438703 -->
      </div>
      <div class="section-header">
        <div>
          <h2>Latest Articles</h2>
          <div class="post-count" id="postCount">Showing 100 articles</div>
        </div>
        <div class="filters">
          <button class="filter-btn active" data-filter="all">All <span>(100)</span></button>
          <button class="filter-btn" data-filter="tech">Tech <span>(30)</span></button>
          <button class="filter-btn" data-filter="finance">Finance <span>(70)</span></button>
        </div>
      </div>
      <div class="ad-banner" style="background:transparent;padding:12px 0">
        <!-- BEGIN AADS AD UNIT 2438703 -->
        <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
          <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                            style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
        </div>
        <!-- END AADS AD UNIT 2438703 -->
      </div>
      <div class="blog-grid" id="blogGrid"></div>
      <div class="ad-banner" style="background:transparent;padding:12px 0">
        <!-- BEGIN AADS AD UNIT 2438703 -->
        <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
          <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                            style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
        </div>
        <!-- END AADS AD UNIT 2438703 -->
      </div>
    </div>
  </main>

  <div class="ad-banner">
    <!-- BEGIN AADS AD UNIT 2438703 -->
    <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
      <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                        style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
    </div>
    <!-- END AADS AD UNIT 2438703 -->
  </div>

  <footer>
    <div class="ad-banner" style="background:transparent;padding:12px 0">
      <!-- BEGIN AADS AD UNIT 2438703 -->
      <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
        <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                          style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
      </div>
      <!-- END AADS AD UNIT 2438703 -->
    </div>
    <div class="footer-links">
      <a href="#">Home</a>
      <a href="#">About</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Contact</a>
    </div>
    <div class="ad-banner" style="background:transparent;padding:12px 0">
      <!-- BEGIN AADS AD UNIT 2438703 -->
      <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
        <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                          style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
      </div>
      <!-- END AADS AD UNIT 2438703 -->
    </div>
    <div class="ad-banner" style="background:transparent;padding:12px 0">
      <!-- BEGIN AADS AD UNIT 2438703 -->
      <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
        <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                          style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
      </div>
      <!-- END AADS AD UNIT 2438703 -->
    </div>
    <div class="ad-banner" style="background:transparent;padding:12px 0">
      <!-- BEGIN AADS AD UNIT 2438703 -->
      <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
        <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                          style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
      </div>
      <!-- END AADS AD UNIT 2438703 -->
    </div>
    <div class="ad-banner" style="background:transparent;padding:12px 0">
      <!-- BEGIN AADS AD UNIT 2438703 -->
      <div id="frame" style="width: 100%;margin: auto;position: relative; z-index: 99998;">
        <iframe data-aa='2438703' src='//acceptable.a-ads.com/2438703/?size=Adaptive'
                          style='border:0; padding:0; width:70%; height:auto; overflow:hidden;display: block;margin: auto'></iframe>
      </div>
      <!-- END AADS AD UNIT 2438703 -->
    </div>
    <p>&copy; 2026 AndroNux. All rights reserved.</p>
  </footer>

  <script>
    const POSTS = ${postsJSON}.map(p => ({id:p[0], title:p[1], description:p[2], category:p[3]}));
    
    const grid = document.getElementById('blogGrid');
    const searchInput = document.getElementById('searchInput');
    const postCount = document.getElementById('postCount');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    let currentFilter = 'all';
    let currentSearch = '';

    const adBlock = '<!-- BEGIN AADS AD UNIT 2438703 --><div id="frame" style="width:100%;margin:auto;position:relative;z-index:99998;"><iframe data-aa="2438703" src="//acceptable.a-ads.com/2438703/?size=Adaptive" style="border:0;padding:0;width:70%;height:auto;overflow:hidden;display:block;margin:auto"></iframe></div><!-- END AADS AD UNIT 2438703 -->';

    function getCardHTML(post) {
      const isTech = post.category === 'tech';
      const icon = isTech ? '&#9881;' : '&#36;';
      const imgClass = isTech ? 'tech' : 'finance';
      return \`<article class="post-card" data-category="\${post.category}" data-id="\${post.id}">
        <div class="card-image \${imgClass}">\${icon}
          <span class="card-category \${imgClass}">\${isTech ? 'Tech' : 'Finance'}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">\${post.title}</h3>
          <p class="card-desc">\${post.description}</p>
          <a href="pages/post-\${post.id}.html" class="card-link">Read More &rarr;</a>
        </div>
      </article>\`;
    }

    function injectAds(html, interval) {
      var parts = [];
      var items = html.split('</div>');
      for (var i = 0; i < items.length; i++) {
        parts.push(items[i] + '</div>');
        if ((i + 1) % interval === 0 && i < items.length - 1) {
          parts.push('<div class="ad-banner" style="background:transparent;padding:12px 0;grid-column:1/-1">' + adBlock + '</div>');
        }
      }
      return parts.join('');
    }

    function renderPosts() {
      const filtered = POSTS.filter(p => {
        const matchFilter = currentFilter === 'all' || p.category === currentFilter;
        const matchSearch = !currentSearch || 
          p.title.toLowerCase().includes(currentSearch) || 
          p.description.toLowerCase().includes(currentSearch);
        return matchFilter && matchSearch;
      });
      
      if (filtered.length === 0) {
        grid.innerHTML = \`<div class="no-results"><h3>No articles found</h3><p>Try adjusting your search or filter to find what you're looking for.</p></div>\`;
        postCount.textContent = 'No articles found';
        return;
      }
      
      var cardsHtml = filtered.map((post, i) => \`<div style="animation-delay:\${i * 0.03}s">\${getCardHTML(post)}</div>\`).join('');
      grid.innerHTML = injectAds(cardsHtml, 4);
      postCount.textContent = \`Showing \${filtered.length} article\${filtered.length > 1 ? 's' : ''}\`;
    }

    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      renderPosts();
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderPosts();
      });
    });

    renderPosts();

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
          }
        });
      }, {threshold: 0.1});
      
      document.querySelectorAll('.post-card').forEach(card => {
        observer.observe(card);
      });
    }

    (function(){setTimeout(function(){var p=document.createElement('div');p.id='adPopup';p.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999999;display:flex;align-items:center;justify-content:center;';
    p.innerHTML='<div style=\"background:#fff;padding:30px;border-radius:16px;max-width:400px;width:90%;text-align:center;position:relative;box-shadow:0 10px 40px rgba(0,0,0,0.3);\">'+
    '<button onclick=\"this.parentElement.parentElement.remove()\" style=\"position:absolute;top:8px;right:12px;border:none;background:none;font-size:28px;cursor:pointer;color:#666;\">&times;</button>'+
    '<h3 style=\"margin-bottom:8px;color:#1C1B1F;\">Support AndroNux</h3>'+
    '<p style=\"color:#666;font-size:0.85rem;margin-bottom:16px;\">Please support us by visiting our sponsors</p>'+
    '<!-- BEGIN AADS AD UNIT 2438703 --><div id=\"frame\" style=\"width:100%;margin:auto;position:relative;z-index:99998;\"><iframe data-aa=\"2438703\" src=\"//acceptable.a-ads.com/2438703/?size=Adaptive\" style=\"border:0;padding:0;width:70%;height:auto;overflow:hidden;display:block;margin:auto\"></iframe></div><!-- END AADS AD UNIT 2438703 -->'+
    '</div>';document.body.appendChild(p)},3000)})();
  </script>
</body>
</html>`;
}

// Ensure pages directory exists
const pagesDir = path.join(__dirname, 'pages');
if (!fs.existsSync(pagesDir)) {
  fs.mkdirSync(pagesDir, { recursive: true });
}

// Generate index.html
console.log('Generating index.html...');
fs.writeFileSync(path.join(__dirname, 'index.html'), generateIndexHTML(ALL_POSTS));
console.log('index.html created successfully!');

// Generate all blog posts
console.log('Generating blog posts...');
for (const post of ALL_POSTS) {
  const [id, title, description] = post;
  const category = id < 31 ? 'tech' : 'finance';
  const html = generateContent(id, title, category, description);
  fs.writeFileSync(path.join(pagesDir, `post-${id}.html`), html);
  console.log(`  Created post-${id}.html - ${title}`);
}
console.log('\\nAll 100 blog posts generated successfully!');
console.log('\\nWebsite structure:');
console.log('  /index.html - Landing page');
console.log('  /pages/post-1.html through /pages/post-100.html - Blog posts');
