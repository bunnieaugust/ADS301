
import { Session, Question, QuestionType } from './types';

export const learningContent: Session = {
  title: "Session 13: The Content Marketing Ecosystem",
  subtitle: "Master the fundamentals of how content marketing drives SEO success.",
  topics: [
    {
      title: "SEO Recap: The Three Pillars",
      points: [
        "Crawling & Discoverability: Search engines need to find your pages. A logical site structure is crucial.",
        "Page Relevance: Your content must be relevant to the search terms you want to rank for.",
        "Importance & Authority: Links from other websites act as 'votes', signifying your site's importance. Not all links are equal."
      ]
    },
    {
      title: "How Links are Valued (PageRank)",
      points: [
        "PageRank is the core algorithm that measures a page's importance based on incoming links.",
        "This value (or 'link juice') flows from one page to another through outgoing links.",
        "Key factors in a link's value are the linking page's authority, topical relevance, and the number of other outgoing links on that page.",
        "Tools like Moz (Domain Authority), Ahrefs, and Majestic help estimate a page's authority."
      ]
    },
    {
      title: "Effective Link Building Strategies",
      points: [
        "Focus on promoting your business, not just chasing rankings. Good marketing naturally attracts good links.",
        "Links are like academic citations; they should be earned and editorially given.",
        "Avoid manipulative tactics like buying links, excessive link swapping, or stuffing ballot boxes.",
      ]
    },
    {
      title: "Guest Posting: Quality over Quantity",
      points: [
        "Guest posting involves creating high-value content for another website to earn a link back to yours.",
        "The most valuable guest post links come from high-authority sites that are topically relevant to your business.",
        "Quality trumps quantity. A few powerful, relevant links are far more valuable than hundreds of low-quality ones.",
        "Avoid guest post spam: ensure your link fits naturally and avoid sites that are clearly just selling links."
      ]
    },
    {
      title: "The Content Marketing Ecosystem",
      points: [
        "Content Marketing builds reputation and is the best way to earn high-quality, natural links.",
        "Use 'Bank Shots': Create great content on your site, get links to it, and that content then links to your important 'money pages'.",
        "Leverage 'Other People's Audiences' (OPA) through guest posts and social media to build your own audience from scratch.",
        "POEM Model: A framework for content distribution consisting of Paid (ads), Owned (your site), and Earned (shares, mentions, links) media."
      ]
    }
  ]
};

export const quizQuestions: Question[] = [
  // Multiple Choice
  { id: 1, type: QuestionType.MULTIPLE_CHOICE, questionText: "In SEO, links from other websites are most commonly compared to what?", options: ["Advertisements", "Votes", "Signposts", "Contracts"], correctAnswer: "Votes" },
  { id: 2, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the name of Google's core algorithm for valuing links?", options: ["LinkRank", "SiteScore", "PageRank", "DomainRank"], correctAnswer: "PageRank" },
  { id: 3, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of these metrics, once visible in a Google Toolbar, is now obsolete?", options: ["Domain Authority", "Page Authority", "Toolbar PageRank", "Trust Flow"], correctAnswer: "Toolbar PageRank" },
  { id: 4, type: QuestionType.MULTIPLE_CHOICE, questionText: "What does the 'POEM' model in content distribution stand for?", options: ["Promote, Own, Engage, Market", "Paid, Owned, Earned, Media", "Paid, Original, Engaging, Media", "Paid, Owned, Earned, Media"], correctAnswer: "Paid, Owned, Earned, Media" },
  { id: 5, type: QuestionType.MULTIPLE_CHOICE, questionText: "When evaluating a site for a guest post, which two factors are most important?", options: ["Site age and color scheme", "Number of pages and logo design", "Authority and topical relevance", "Traffic source and ad revenue"], correctAnswer: "Authority and topical relevance" },
  { id: 6, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of the following is considered a 'white-hat' link building strategy?", options: ["Buying links in bulk", "Creating great content that earns links naturally", "Using private blog networks (PBNs)", "Excessive link swapping"], correctAnswer: "Creating great content that earns links naturally" },
  { id: 7, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the concept of a 'Bank Shot' in content marketing?", options: ["Paying for a link directly to a product page", "Creating content that gets links, which then links to your money page", "Getting a link from a financial institution's website", "A link that immediately results in a sale"], correctAnswer: "Creating content that gets links, which then links to your money page" },
  { id: 8, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of the three SEO pillars is most directly influenced by link building?", options: ["Crawling & Discoverability", "Page Relevance", "Importance & Authority", "Site Speed"], correctAnswer: "Importance & Authority" },
  { id: 9, type: QuestionType.MULTIPLE_CHOICE, questionText: "What does 'OPA' stand for in the context of audience building?", options: ["Official Partner Agreement", "Online Promotion Audience", "Other People's Audience", "Optimized Page Audience"], correctAnswer: "Other People's Audience" },
  { id: 10, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which statement about links is true according to the presentation?", options: ["All links are equal", "More links are always better than fewer links", "Links are not equal; quality matters", "Links from social media are the most powerful"], correctAnswer: "Links are not equal; quality matters" },
  { id: 11, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of the following is NOT a tool for assessing link value?", options: ["Moz", "Majestic SEO", "Ahrefs", "Google Analytics"], correctAnswer: "Google Analytics" },
  { id: 12, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the primary goal of the 'Crawling and Discoverability' phase of SEO?", options: ["To rank #1 for a keyword", "To have search engines find all pages on your site", "To get as many links as possible", "To make your site look good"], correctAnswer: "To have search engines find all pages on your site" },
  { id: 13, type: QuestionType.MULTIPLE_CHOICE, questionText: "If a page has high authority and links to 100 other pages, how is its PageRank distributed?", options: ["It's given entirely to the first link", "It's given entirely to the most relevant link", "It's split among all 100 outgoing links", "It is not distributed at all"], correctAnswer: "It's split among all 100 outgoing links" },
  { id: 14, type: QuestionType.MULTIPLE_CHOICE, questionText: "According to link building best practices, you can't...", options: ["...write a guest post.", "...ask for a link.", "...stuff the ballot box.", "...promote your business."], correctAnswer: "...stuff the ballot box." },
  { id: 15, type: QuestionType.MULTIPLE_CHOICE, questionText: "What kind of content is part of the 'Owned' category in the POEM model?", options: ["A newspaper article about your company", "A paid Google Ad", "A blog post on your company's website", "A tweet from an influencer mentioning your product"], correctAnswer: "A blog post on your company's website" },
  { id: 16, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is a major risk of using low-quality or irrelevant infographics for link building?", options: ["They are too expensive to create", "They can be ignored or seen as spam", "They load too slowly on web pages", "They are difficult to share on social media"], correctAnswer: "They can be ignored or seen as spam" },
  { id: 17, type: QuestionType.MULTIPLE_CHOICE, questionText: "The main purpose of guest posting for SEO is to:", options: ["Get paid for writing", "Increase your social media followers", "Earn a high-quality backlink", "Practice your writing skills"], correctAnswer: "Earn a high-quality backlink" },
  { id: 18, type: QuestionType.MULTIPLE_CHOICE, questionText: "Content syndication is when:", options: ["Your content is published on another site", "You create a video version of your blog post", "You delete old content from your site", "You buy links to your content"], correctAnswer: "Your content is published on another site" },
  { id: 19, type: QuestionType.MULTIPLE_CHOICE, questionText: "In link building, 'quality' of a link primarily refers to its:", options: ["Length of the anchor text", "Color and font size", "Authority and relevance", "Position on the page"], correctAnswer: "Authority and relevance" },
  { id: 20, type: QuestionType.MULTIPLE_CHOICE, questionText: "The 'Content Marketing Ecosystem' aims to reach various groups EXCEPT:", options: ["Media and Bloggers", "Customers and Partners", "Competitors' employees", "Influencers"], correctAnswer: "Competitors' employees" },
  { id: 21, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which is an example of 'Earned Media'?", options: ["Your company's Facebook page", "A sponsored post on a blog", "A journalist writing an unsolicited positive review of your product", "An email newsletter to your subscribers"], correctAnswer: "A journalist writing an unsolicited positive review of your product" },
  { id: 22, type: QuestionType.MULTIPLE_CHOICE, questionText: "What does it mean that guest posting quality 'trumps quantity'?", options: ["It's better to post on as many blogs as possible", "One high-quality link is better than many low-quality links", "The longer the guest post, the better", "You should only write one guest post per year"], correctAnswer: "One high-quality link is better than many low-quality links" },
  { id: 23, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is a key component of 'Enhanced Content'?", options: ["It's always text-only", "It's more comprehensive than an average guest post", "It must be published on your own site", "It is always short and easy to read"], correctAnswer: "It's more comprehensive than an average guest post" },
  { id: 24, type: QuestionType.MULTIPLE_CHOICE, questionText: "The primary focus of building an audience should be on:", options: ["Getting the highest possible number of followers", "Building an engaged audience that cares about your content", "Only targeting media and journalists", "Automating all social media posts"], correctAnswer: "Building an engaged audience that cares about your content" },
  { id: 25, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which tactic is a DON'T for obtaining links?", options: ["Sending a press release on a wire service", "Creating a highly relevant widget", "Using comment spam to drop links", "Syndicating your content with attribution"], correctAnswer: "Using comment spam to drop links" },
  { id: 26, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is a major reason why content marketing is crucial for SEO?", options: ["It's the cheapest marketing tactic", "It's the best way to obtain high-quality links naturally", "It guarantees top rankings in one week", "It replaces the need for a good website"], correctAnswer: "It's the best way to obtain high-quality links naturally" },
  { id: 27, type: QuestionType.MULTIPLE_CHOICE, questionText: "A new webpage is typically given a...", options: ["...high initial PageRank.", "...PageRank of zero that never changes.", "...small initial PageRank.", "...PageRank based on its word count."], correctAnswer: "...small initial PageRank." },
  { id: 28, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of these is NOT part of the 'Content Marketing Ecosystem & SEO' diagram?", options: ["Branded & Editorial Content", "Search Engine Optimization", "Social Promotion & Engagement", "Traditional Print Advertising"], correctAnswer: "Traditional Print Advertising" },
  { id: 29, type: QuestionType.MULTIPLE_CHOICE, questionText: "When getting started with audience building, if you have no audience, you should leverage:", options: ["Door-to-door sales", "Other People's Audiences (OPA)", "A large advertising budget", "Search engine penalties"], correctAnswer: "Other People's Audiences (OPA)" },
  { id: 30, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the relationship between Page Relevance and keywords?", options: ["They are unrelated", "A page must be relevant to the keywords it wants to rank for", "The more keywords, the higher the relevance, regardless of content", "Relevance only applies to the homepage"], correctAnswer: "A page must be relevant to the keywords it wants to rank for" },
  { id: 31, type: QuestionType.MULTIPLE_CHOICE, questionText: "What happens to a link's value if it's placed on a page with no topical relevance?", options: ["Its value increases significantly", "Its value is very low", "Its value is unchanged", "It becomes a nofollow link automatically"], correctAnswer: "Its value is very low" },
  { id: 32, type: QuestionType.MULTIPLE_CHOICE, questionText: "The value passed by a link is often called...", options: ["...link dust.", "...link juice.", "...link air.", "...link credit."], correctAnswer: "...link juice." },
  { id: 33, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is a primary risk of avoiding 'guest post spam'?", options: ["Getting a penalty from Google", "Getting too much traffic", "Building too many good links", "Annoying your competitors"], correctAnswer: "Getting a penalty from Google" },
  { id: 34, type: QuestionType.MULTIPLE_CHOICE, questionText: "Publishing a study with original data on your site is a good strategy because:", options: ["It's easy and requires no effort", "It guarantees social media virality", "Media and other sites love to cite and link to data", "It is the only type of content Google ranks"], correctAnswer: "Media and other sites love to cite and link to data" },
  { id: 35, type: QuestionType.MULTIPLE_CHOICE, questionText: "The final step in the 'Content Marketing Ecosystem' workflow shown is:", options: ["Social Promotion", "Relationship Building", "Creating Content", "Measuring ROI"], correctAnswer: "Relationship Building" },
  { id: 36, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which statement best describes the role of influencers?", options: ["They are a distraction from real marketing", "They are an accelerant for content promotion", "They only matter for fashion brands", "They are a replacement for SEO"], correctAnswer: "They are an accelerant for content promotion" },
  { id: 37, type: QuestionType.MULTIPLE_CHOICE, questionText: "A key part of the 'Basics of SEO Recap' is that site structure is...", options: ["...not very important.", "...only important for e-commerce sites.", "...really important for crawling.", "...something you set once and never change."], correctAnswer: "...really important for crawling." },
  { id: 38, type: QuestionType.MULTIPLE_CHOICE, questionText: "Why is it important to avoid being too focused on just 'getting rankings'?", options: ["Rankings don't bring any traffic", "Focusing on promoting the business effectively is a better long-term strategy", "Google changes its algorithm too often", "It's impossible to track rankings"], correctAnswer: "Focusing on promoting the business effectively is a better long-term strategy" },
  { id: 39, type: QuestionType.MULTIPLE_CHOICE, questionText: "The graphic 'Who Ranks First' illustrates that a site with many links generally has...", options: ["...lower rankings.", "...a better design.", "...higher rankings.", "...a physical store."], correctAnswer: "...higher rankings." },
  { id: 40, type: QuestionType.MULTIPLE_CHOICE, questionText: "What does the phrase 'Links Are Not Equal' imply?", options: ["Links from powerful sites are more valuable than links from weak sites", "All links have the exact same value", "You should only get links from new websites", "Links in the footer are the best"], correctAnswer: "Links from powerful sites are more valuable than links from weak sites" },
  { id: 41, type: QuestionType.MULTIPLE_CHOICE, questionText: "To avoid 'guest post spam', you should ensure the link...", options: ["...is bright red and blinking.", "...is the very first word in the article.", "...opens in a new tab.", "...fits the content naturally."], correctAnswer: "...fits the content naturally." },
  { id: 42, type: QuestionType.MULTIPLE_CHOICE, questionText: "Which of the following would be 'Enhanced Content'?", options: ["A short tweet", "A 200-word blog comment", "An interactive data visualization", "A company's address"], correctAnswer: "An interactive data visualization" },
  { id: 43, type: QuestionType.MULTIPLE_CHOICE, questionText: "What's the relationship between 'off-site' and 'on-site' content in this ecosystem?", options: ["They are completely separate and should not interact", "They work together to build authority and drive traffic", "Off-site content is always more important", "On-site content is only for existing customers"], correctAnswer: "They work together to build authority and drive traffic" },
  { id: 44, type: QuestionType.MULTIPLE_CHOICE, questionText: "A press release distributed on a wire service is an example of:", options: ["Owned Media", "Earned Media", "Paid Media", "Shared Media"], correctAnswer: "Paid Media" },
  { id: 45, type: QuestionType.MULTIPLE_CHOICE, questionText: "The 'Content Opens Doors' slide suggests that a good content piece helps create:", options: ["A reason to contact influencers and media", "A barrier to entry for competitors", "A legal contract with your audience", "A new product"], correctAnswer: "A reason to contact influencers and media" },
  { id: 46, type: QuestionType.MULTIPLE_CHOICE, questionText: "An iterative algorithm in the context of PageRank means:", options: ["The calculation is only done once", "The calculation is performed repeatedly until the values stabilize", "It's a guess that is usually wrong", "The algorithm is easy to calculate by hand"], correctAnswer: "The calculation is performed repeatedly until the values stabilize" },
  { id: 47, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the most likely outcome of publishing great content online with no promotion?", options: ["It will instantly go viral", "Google will rank it #1 immediately", "Nothing will happen; it will have no audience", "You will get thousands of links overnight"], correctAnswer: "Nothing will happen; it will have no audience" },
  { id: 48, type: QuestionType.MULTIPLE_CHOICE, questionText: "When assessing link value, a metric like Domain Authority is used to estimate a site's overall...", options: ["...age.", "...design quality.", "...strength or authority.", "...number of employees."], correctAnswer: "...strength or authority." },
  { id: 49, type: QuestionType.MULTIPLE_CHOICE, questionText: "What is the primary reason content marketing is considered 'expensive'?", options: ["It requires buying expensive software", "Quality content requires significant time, skill, and resources to create", "You have to pay for every link you get", "Google charges a fee for good content"], correctAnswer: "Quality content requires significant time, skill, and resources to create" },
  { id: 50, type: QuestionType.MULTIPLE_CHOICE, questionText: "The overall theme of Session 13 is that content marketing and SEO are:", options: ["Completely separate fields", "Deeply interconnected", "Outdated marketing tactics", "Only for large companies"], correctAnswer: "Deeply interconnected" },

  // Fill in the Blank
  { id: 51, type: QuestionType.FILL_IN_THE_BLANK, questionText: "High-quality links from other sites are a primary way to trigger search engine ______ ______.", correctAnswer: "ranking signals" },
  { id: 52, type: QuestionType.FILL_IN_THE_BLANK, questionText: "When assessing link value, you should place the most weight on ______ ______.", correctAnswer: "Domain Authority" },
  { id: 53, type: QuestionType.FILL_IN_THE_BLANK, questionText: "The concept of using someone else's followers to grow your own is leveraging ______ ______ audiences.", correctAnswer: "other people's" },
  { id: 54, type: QuestionType.FILL_IN_THE_BLANK, questionText: "For guest posting, the two most critical factors for a link's value are high authority and high ______ ______.", correctAnswer: "topical relevance" },
  { id: 55, type: QuestionType.FILL_IN_THE_BLANK, questionText: "The content distribution framework consisting of Paid, Owned, and Earned categories is known as the ______ ______.", correctAnswer: "POEM model" },
  { id: 56, type: QuestionType.FILL_IN_THE_BLANK, questionText: "Content that is significantly more comprehensive than average, such as an interactive tool or video series, is called ______ ______.", correctAnswer: "enhanced content" },
  { id: 57, type: QuestionType.FILL_IN_THE_BLANK, questionText: "The idea of getting links to a blog post which then links to your product page is a strategy called a ______ ______.", correctAnswer: "bank shot" },
  { id: 58, type: QuestionType.FILL_IN_THE_BLANK, questionText: "According to the presentation, when it comes to links, quality trumps ______.", correctAnswer: "quantity" },
  { id: 59, type: QuestionType.FILL_IN_THE_BLANK, questionText: "Leaving irrelevant comments on blogs just to get a link is a spammy practice known as ______ ______.", correctAnswer: "comment spam" },
  { id: 60, type: QuestionType.FILL_IN_THE_BLANK, questionText: "For search engines to find your website's pages, your site needs good crawling and ______.", correctAnswer: "discoverability" },
  { id: 61, type: QuestionType.FILL_IN_THE_BLANK, questionText: "An important principle of audience building is that ______ matters more than just the number of followers.", correctAnswer: "engagement" },
  { id: 62, type: QuestionType.FILL_IN_THE_BLANK, questionText: "The process of getting your content republished on another website is called content ______.", correctAnswer: "syndication" },
  { id: 63, type: QuestionType.FILL_IN_THE_BLANK, questionText: "The value that a link passes to another page is often referred to as ______ ______.", correctAnswer: "link juice" },
  { id: 64, type: QuestionType.FILL_IN_THE_BLANK, questionText: "Media, bloggers, and influencers are all key parts of the content marketing ______.", correctAnswer: "ecosystem" },
  { id: 65, type: QuestionType.FILL_IN_THE_BLANK, questionText: "A link from a high-authority site is better, meaning it has higher ______ ______.", correctAnswer: "Domain Authority" },
];
