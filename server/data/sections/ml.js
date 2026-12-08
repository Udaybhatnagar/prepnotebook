import { V, search } from '../videos.js';

// Topic-level Hindi videos. CampusX "100 Days of ML" video ids where known; otherwise a
// YouTube search pinned to the CampusX channel name for that exact topic.
const cx = (q) => search(`CampusX ${q} Hindi`);

export default {
  slug: 'ml', name: 'Machine Learning', code: 'ML', bg: '#DCFCE7', fg: '#166534',
  sub: 'Maths to MLOps — the full ML interview syllabus',
  description: 'Everything an ML interview asks, in plain words: how machines learn, how to prepare data, every classic algorithm, how to judge a model, and how to ship it. Each lesson has a Hinglish summary and a ready-made interview answer.',
  tracks: ['Foundations', 'Data & Features', 'Supervised Learning', 'Unsupervised Learning', 'Evaluation & Deployment'],
  videos: [V.campusMl, V.krishMl, V.krishStats],
  trackVideos: {
    Foundations: [V.campusMl, V.krishStats],
    'Data & Features': [V.campusMl],
    'Supervised Learning': [V.campusMl, V.krishMl],
    'Unsupervised Learning': [V.campusMl, V.krishMl],
    'Evaluation & Deployment': [V.campusMl],
  },
  topics: [
    // ====================================================== Foundations
    {
      slug: 'ml-what-is-ml', track: 'Foundations', level: 'Beginner', mins: 6, title: 'What is Machine Learning?',
      summary: 'Learning rules from data instead of writing them',
      oneLine: 'Machine learning means the computer learns the rules by looking at examples, instead of a programmer writing every rule.',
      why: 'This is the first question in almost every ML interview. A clear, simple answer shows you understand the basics.',
      steps: [
        ['Normal programming', 'You write the rules. Input + rules → output. Example: if the email contains “lottery”, mark it spam.'],
        ['Machine learning', 'You give examples with answers. Input + answers → the computer finds the rules itself.'],
        ['Then it predicts', 'Once it has learned the pattern, it can give answers for new inputs it has never seen.'],
        ['It gets better with data', 'More good examples usually means better rules and better predictions.'],
      ],
      analogy: 'A child learns what a dog is by seeing many dogs, not by reading a definition. ML learns the same way — from examples.',
      hinglish: 'Normal coding mein hum rules likhte hain. ML mein hum examples dikhate hain aur computer khud rules seekh leta hai — jaise bachcha dekh-dekh ke seekhta hai.',
      code: `from sklearn.linear_model import LinearRegression
X = [[500], [800], [1000]]     # house size (sq ft)
y = [25, 40, 50]               # price (lakh)
model = LinearRegression().fit(X, y)   # learn the rule
print(model.predict([[900]]))  # ≈ 45 lakh`, lang: 'python',
      codeNote: 'We never wrote “price = size × 0.05”. The model found that rule from three examples.',
      points: ['Use ML when rules are too many or too fuzzy to write by hand', 'Examples: spam filters, recommendations, face unlock, fraud detection', 'Data quality matters more than the algorithm'],
      mistakes: ['Using ML when a simple if-else rule would work fine'],
      say: '“Machine learning is a way to build programs that learn patterns from data instead of hard-coded rules. We train a model on examples with known answers, and it generalises to predict answers for new data — like a spam filter learning from labelled emails.”',
      qa: [
        ['What is machine learning in simple words?', 'Teaching a computer to find patterns from examples so it can make predictions on new data, without us writing every rule.'],
        ['How is ML different from traditional programming?', 'Traditional: data + rules → answers. ML: data + answers → rules (the model). Then the model gives answers for new data.'],
        ['Give three real-life uses of ML.', 'Spam filtering in Gmail, product recommendations on Amazon, and fraud detection on card payments.'],
      ],
      videos: [cx('What is Machine Learning?'), cx('Applications of Machine Learning')],
    },
    {
      slug: 'ml-ai-ml-dl', track: 'Foundations', level: 'Beginner', mins: 5, title: 'AI vs ML vs Deep Learning vs GenAI',
      summary: 'How the four terms fit inside each other',
      oneLine: 'AI is the big goal (smart machines), ML is one way to get there (learning from data), deep learning is ML with neural networks, and GenAI is deep learning that creates new content.',
      why: 'Interviewers use this to check you don’t mix up buzzwords.',
      steps: [
        ['AI (biggest circle)', 'Any technique that makes machines act smart — including old rule-based systems and chess programs.'],
        ['ML (inside AI)', 'Systems that learn patterns from data instead of fixed rules.'],
        ['Deep Learning (inside ML)', 'ML using neural networks with many layers. Great for images, sound and text.'],
        ['Generative AI (inside DL)', 'Deep learning models that create new things — text (ChatGPT), images, music, code.'],
      ],
      analogy: 'Like Russian dolls: AI holds ML, ML holds deep learning, and deep learning holds GenAI.',
      hinglish: 'Socho ek dabba ke andar dabba: AI sabse bada, uske andar ML, uske andar Deep Learning, aur uske andar GenAI jo naya content banata hai.',
      code: null,
      points: ['Classic ML works well on tables (Excel-like data)', 'Deep learning shines on images, audio, text', 'GenAI = models that generate, not just predict'],
      mistakes: ['Saying “AI and ML are the same thing”'],
      say: '“AI is the broad field of making machines intelligent. Machine learning is a subset where systems learn from data. Deep learning is a subset of ML using multi-layer neural networks, and generative AI uses deep learning to create new content like text and images.”',
      qa: [
        ['Is all AI machine learning?', 'No. Rule-based expert systems and search algorithms are AI but don’t learn from data.'],
        ['When would you use classic ML instead of deep learning?', 'For small or tabular data, when you need fast training and explainability — e.g. a credit score model with XGBoost.'],
      ],
      videos: [cx('AI vs ML vs DL for beginners')],
    },
    {
      slug: 'ml-types', track: 'Foundations', level: 'Beginner', mins: 7, title: 'Types of ML: supervised, unsupervised, reinforcement',
      summary: 'Learning with answers, without answers, and by trial',
      oneLine: 'Supervised learning learns from labelled answers, unsupervised finds groups on its own, and reinforcement learns by trying and getting rewards.',
      why: 'Almost every ML question starts by deciding which type of problem it is.',
      steps: [
        ['Supervised', 'Data has the answer (label). Regression predicts a number (house price). Classification predicts a category (spam or not).'],
        ['Unsupervised', 'No answers. The model finds structure — clusters of similar customers, or fewer features (PCA).'],
        ['Reinforcement', 'An agent takes actions, gets rewards or penalties, and learns the best strategy over time (games, robots).'],
        ['In between', 'Semi-supervised uses a few labels + lots of unlabelled data. Self-supervised creates its own labels (how LLMs are pre-trained).'],
      ],
      analogy: 'Supervised = studying with an answer key. Unsupervised = sorting your photos into albums by yourself. Reinforcement = learning cycling by falling and trying again.',
      hinglish: 'Supervised mein answer key milti hai. Unsupervised mein khud groups banane padte hain. Reinforcement mein galti karke, inaam paake seekhte hain.',
      code: null,
      points: ['Regression → number, Classification → category', 'Clustering and dimensionality reduction are unsupervised', 'RL needs an environment and a reward'],
      mistakes: ['Calling a price prediction problem “classification”'],
      say: '“In supervised learning the data is labelled, so we learn a mapping from inputs to outputs — regression for numbers, classification for categories. Unsupervised learning finds hidden structure without labels, like clustering. Reinforcement learning trains an agent through rewards from an environment.”',
      qa: [
        ['Is predicting tomorrow’s temperature regression or classification?', 'Regression — the output is a continuous number.'],
        ['Give an example of unsupervised learning.', 'Grouping customers by buying behaviour with K-Means to target marketing.'],
        ['What is self-supervised learning?', 'The model makes its own labels from the data — e.g. hide the next word and predict it. This is how LLMs are pre-trained.'],
      ],
      videos: [cx('Types of Machine Learning')],
    },
    {
      slug: 'ml-batch-online', track: 'Foundations', level: 'Intermediate', mins: 6, title: 'Batch vs online learning, instance vs model-based',
      summary: 'How and when a model learns',
      oneLine: 'Batch learning trains once on all data; online learning keeps learning from new data bit by bit. Instance-based models remember examples; model-based models learn a formula.',
      why: 'Shows you think about real systems where data keeps arriving.',
      steps: [
        ['Batch (offline) learning', 'Train on the full dataset, deploy, and retrain later from scratch. Simple and common.'],
        ['Online learning', 'Update the model continuously with small chunks of new data. Good for fast-changing data like stock prices or news.'],
        ['Instance-based', 'Keep the training examples and compare new points to them (KNN). No real “training”.'],
        ['Model-based', 'Learn parameters (a formula) from data, then throw the data away (linear regression).'],
      ],
      analogy: 'Batch = studying the whole book once before the exam. Online = learning a little from every new class.',
      hinglish: 'Batch matlab ek baar poora data padh ke model banao. Online matlab roz naya data aata rahe aur model thoda-thoda update hota rahe.',
      code: null,
      points: ['Online learning risk: bad data can quickly spoil the model', 'KNN is instance-based; linear/logistic regression are model-based'],
      mistakes: [],
      say: '“Batch learning trains on all available data at once and is retrained periodically; online learning updates incrementally as new data arrives, which suits streaming data. Instance-based methods like KNN compare to stored examples, while model-based methods learn parameters.”',
      qa: [
        ['When would you choose online learning?', 'When data arrives continuously and patterns change quickly — e.g. ad click prediction or news recommendations.'],
        ['Is KNN instance-based or model-based?', 'Instance-based: it stores the training data and compares new points to it at prediction time.'],
      ],
      videos: [cx('Online vs Offline learning'), cx('Instance-based vs Model-based learning')],
    },
    {
      slug: 'ml-lifecycle', track: 'Foundations', level: 'Beginner', mins: 7, title: 'The ML project lifecycle',
      summary: 'From business problem to a deployed model',
      oneLine: 'An ML project goes: understand the problem → collect data → clean and explore → build features → train → evaluate → deploy → monitor.',
      why: 'Interviewers want to know you see the whole project, not only model.fit().',
      steps: [
        ['Frame the problem', 'What exactly do we predict? How will it be used? What metric means success?'],
        ['Get and clean data', 'Collect it, fix missing values, remove duplicates, check for errors.'],
        ['Explore and build features', 'Plot the data, find patterns, create helpful columns.'],
        ['Train and evaluate', 'Try a simple baseline first, then better models. Compare on validation data.'],
        ['Deploy and monitor', 'Put it behind an API, watch its accuracy, retrain when data changes.'],
      ],
      analogy: 'Like cooking for a party: know what guests want, buy and wash ingredients, cook, taste, serve, and keep checking if people like it.',
      hinglish: 'Pehle samjho problem kya hai, phir data lao aur saaf karo, model banao, check karo, deploy karo — aur baad mein bhi nazar rakho.',
      code: null,
      points: ['Most time goes into data work, not modelling', 'Always start with a simple baseline', 'Agree on the metric before training'],
      mistakes: ['Jumping to deep learning before trying a simple baseline'],
      say: '“I follow the ML lifecycle: frame the business problem and success metric, collect and clean data, do EDA and feature engineering, train a baseline then better models, evaluate on held-out data, deploy behind an API, and monitor for drift so we can retrain.”',
      qa: [
        ['What is a baseline model and why build one?', 'A very simple model (like predicting the average). It tells you whether your complex model is actually adding value.'],
        ['Which step usually takes the most time?', 'Data collection, cleaning and feature engineering — often 60–80% of the project.'],
      ],
      videos: [cx('Machine Learning Development Life Cycle'), cx('How to frame a Machine Learning problem')],
    },
    {
      slug: 'ml-challenges', track: 'Foundations', level: 'Beginner', mins: 5, title: 'Common challenges in ML',
      summary: 'Bad data, too little data, and more',
      oneLine: 'Most ML projects fail because of data problems — too little data, wrong data, biased data — not because of the algorithm.',
      why: 'A favourite “what can go wrong?” question.',
      steps: [
        ['Not enough data', 'The model can’t learn the real pattern from a few examples.'],
        ['Non-representative data', 'Training data doesn’t look like real-world data (e.g. only city users).'],
        ['Poor quality data', 'Missing values, typos, outliers, wrong labels.'],
        ['Irrelevant features', 'Columns that don’t help add noise.'],
        ['Overfitting / underfitting', 'Too complex or too simple models.'],
      ],
      analogy: 'Garbage in, garbage out — a great chef can’t make good food from spoiled vegetables.',
      hinglish: 'Data hi kharab ho toh model kitna bhi achha ho, result kharab hi aayega — garbage in, garbage out.',
      code: null,
      points: ['Check data before blaming the model', 'Collect data that matches real usage', 'Labels can be wrong — spot-check them'],
      mistakes: [],
      say: '“The biggest challenges are data-related: insufficient or non-representative data, poor quality and noisy labels, and irrelevant features. On the model side, overfitting and underfitting. Deployment adds drift and the cost of maintaining the model.”',
      qa: [
        ['What does “garbage in, garbage out” mean in ML?', 'If training data is wrong or biased, the model learns those mistakes no matter how good the algorithm is.'],
        ['What is sampling bias?', 'When training data is collected in a way that doesn’t represent the real population, so the model performs badly for groups it rarely saw.'],
      ],
      videos: [cx('Challenges in Machine Learning')],
    },
    {
      slug: 'ml-math-essentials', track: 'Foundations', level: 'Beginner', mins: 9, title: 'Maths you need: vectors, matrices, derivatives',
      summary: 'Only the intuition interviews ask for',
      oneLine: 'You need three ideas: data is stored as vectors and matrices, models multiply them, and derivatives tell the model which way to adjust.',
      why: 'You don’t need to be a mathematician, but you must explain these ideas simply.',
      steps: [
        ['Vector', 'A list of numbers. One house = [size, rooms, age].'],
        ['Matrix', 'A table of numbers. All houses together = rows × columns.'],
        ['Dot product', 'Multiply matching numbers and add them. A model’s prediction is often weights · features.'],
        ['Derivative (slope)', 'How much the output changes when you nudge the input. Used to find which way reduces error.'],
        ['Gradient', 'The derivative for every weight at once — it points uphill, so we step the other way.'],
      ],
      analogy: 'A derivative is the slope of a hill under your feet — it tells you which direction is downhill.',
      hinglish: 'Vector = numbers ki list, matrix = numbers ki table. Derivative batata hai kis taraf chalne se error kam hoga — jaise pahad pe dhalaan mehsoos karna.',
      code: `import numpy as np
x = np.array([1200, 3, 10])        # one house: size, rooms, age
w = np.array([0.04, 2.0, -0.3])    # learned weights
print(x @ w)                       # dot product = prediction`, lang: 'python',
      codeNote: 'The “@” is a dot product: 1200×0.04 + 3×2 + 10×(−0.3) = 51.',
      points: ['Linear algebra = how data is stored and combined', 'Calculus = how models learn (gradients)', 'Probability = how we handle uncertainty'],
      mistakes: [],
      say: '“ML relies on linear algebra to represent data as vectors and matrices and compute predictions with dot products, calculus to compute gradients that tell us how to update weights, and probability and statistics to model uncertainty and evaluate results.”',
      qa: [
        ['Why is linear algebra important in ML?', 'Data, weights and predictions are vectors and matrices; training and prediction are mostly matrix operations, which GPUs make fast.'],
        ['What is a gradient?', 'A vector of partial derivatives showing how the loss changes with each weight; we move opposite to it to reduce the loss.'],
      ],
      videos: [cx('linear algebra for machine learning')],
    },
    {
      slug: 'ml-stats-basics', track: 'Foundations', level: 'Beginner', mins: 10, title: 'Statistics and probability basics',
      summary: 'Mean, median, variance, distributions, correlation',
      oneLine: 'Statistics summarises data (average, spread) and probability measures how likely something is — both are used everywhere in ML.',
      why: 'Data science interviews always include a few stats questions.',
      steps: [
        ['Mean, median, mode', 'Mean = average. Median = middle value (better with outliers). Mode = most common value.'],
        ['Variance and standard deviation', 'How spread out the data is. Small = values close together.'],
        ['Normal distribution', 'The bell curve. About 68% of values lie within 1 standard deviation of the mean, 95% within 2.'],
        ['Correlation', 'How two columns move together, from −1 to +1. Correlation is not causation!'],
        ['Probability and Bayes', 'Bayes’ rule updates a belief when new evidence arrives — the idea behind Naive Bayes.'],
      ],
      analogy: 'If 9 friends earn ₹30k and one earns ₹10 lakh, the mean looks rich but the median (₹30k) tells the real story.',
      hinglish: 'Mean average hai, median beech wali value. Ek bahut ameer dost se mean bigad jaata hai, median sach batata hai.',
      code: `import numpy as np
salaries = [30, 32, 28, 31, 1000]   # thousand ₹
print(np.mean(salaries))   # 224.2  ← pulled up by one outlier
print(np.median(salaries)) # 31     ← the honest middle`, lang: 'python',
      codeNote: 'One big value changes the mean a lot but barely moves the median.',
      points: ['Use median for skewed data like income', 'Standard deviation is in the same units as the data', 'p-value: chance of seeing this result if nothing special is going on'],
      mistakes: ['Assuming correlation means one thing causes the other'],
      say: '“Mean is sensitive to outliers while the median isn’t, so I use the median for skewed data. Variance and standard deviation measure spread. Correlation measures linear association between −1 and 1, but it doesn’t imply causation.”',
      qa: [
        ['Mean vs median — when to use which?', 'Mean for symmetric data without big outliers; median for skewed data like salaries or house prices.'],
        ['What is the central limit theorem?', 'Averages of many random samples are roughly normally distributed, even if the original data isn’t. This is why many statistical tests work.'],
        ['Correlation vs causation?', 'Correlation means two things move together; causation means one actually causes the other. Ice-cream sales and drowning correlate (both rise in summer) but one doesn’t cause the other.'],
      ],
      videos: [V.krishStats],
    },
    {
      slug: 'ml-train-test-split', track: 'Foundations', level: 'Beginner', mins: 7, title: 'Train, validation and test sets',
      summary: 'Why we hide some data, and data leakage',
      oneLine: 'We train on one part of the data, tune on another (validation), and check the final score on a part the model has never seen (test).',
      why: 'Without this, you can’t trust any accuracy number you report.',
      steps: [
        ['Training set (~70%)', 'The model learns from this.'],
        ['Validation set (~15%)', 'Used to compare models and tune settings.'],
        ['Test set (~15%)', 'Touched only once at the end — your honest final score.'],
        ['Stratify', 'For classification, keep the same class ratio in each split.'],
        ['Avoid leakage', 'Never let information from validation/test (or the future) sneak into training.'],
      ],
      analogy: 'Practice questions (train), mock test (validation), final board exam (test). If you see the board paper early, your marks mean nothing.',
      hinglish: 'Practice questions se seekho, mock test se check karo, aur final exam ka paper pehle mat dekho — warna marks jhoothe hain.',
      code: `from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)`, lang: 'python',
      codeNote: 'stratify=y keeps the same share of each class in train and test; random_state makes the split repeatable.',
      points: ['Time-series: split by time, never randomly', 'Fit scalers/encoders on training data only', 'Small data → use cross-validation'],
      mistakes: ['Scaling the full dataset before splitting (leakage)', 'Tuning on the test set again and again'],
      say: '“I split data into train, validation and test. The model learns on train, I tune hyperparameters on validation, and report the final score once on test. I stratify for classification, split by time for time series, and fit preprocessing only on training data to avoid leakage.”',
      qa: [
        ['What is data leakage? Give an example.', 'When information not available at prediction time gets into training. Example: computing the mean for scaling on the whole dataset, or including a “refund issued” column when predicting fraud.'],
        ['Why do we need a validation set if we have a test set?', 'If we tune on the test set, it stops being unseen and the score becomes optimistic. Validation is for tuning; test is the final, untouched check.'],
      ],
      videos: [cx('train test split data leakage')],
    },

    // ====================================================== Data & Features
    {
      slug: 'ml-eda', track: 'Data & Features', level: 'Beginner', mins: 8, title: 'Exploratory Data Analysis (EDA)',
      summary: 'Getting to know your data before modelling',
      oneLine: 'EDA means looking at your data — summaries and charts — to understand it before you build a model.',
      why: 'Good EDA finds problems early and gives ideas for features.',
      steps: [
        ['First look', 'Shape, column types, first rows, missing values, duplicates (df.info(), df.describe()).'],
        ['Univariate', 'One column at a time: histograms for numbers, bar charts for categories.'],
        ['Bivariate', 'Two columns together: scatter plots, box plots, correlation heatmap.'],
        ['Target analysis', 'How each feature relates to what you want to predict.'],
        ['Write down findings', 'Outliers, skew, imbalance, strong features — they decide your next steps.'],
      ],
      analogy: 'Before cooking, you look at the ingredients: what’s fresh, what’s missing, what goes well together.',
      hinglish: 'Model banane se pehle data ko achhe se dekho — kaunsi values missing hain, kya ajeeb hai, kaunsa column kaam ka hai.',
      code: `import pandas as pd
df = pd.read_csv("houses.csv")
df.info()                     # types + missing values
df.describe()                 # mean, min, max, quartiles
df["city"].value_counts()     # category counts
df.corr(numeric_only=True)["price"].sort_values()`, lang: 'python',
      codeNote: 'Four lines already show missing data, ranges, category balance and which columns move with price.',
      points: ['Check the target distribution first', 'Look for skew → log transform may help', 'Pandas profiling / ydata-profiling automates a first report'],
      mistakes: ['Skipping EDA and going straight to model.fit()'],
      say: '“I start with EDA: check shape, types, missing values and duplicates, then univariate distributions, bivariate relationships with the target, and correlations. It tells me what cleaning, transformations and features I need.”',
      qa: [
        ['What do you look for during EDA?', 'Missing values, duplicates, outliers, skewed distributions, class imbalance, and which features relate to the target.'],
        ['What does df.describe() show?', 'Count, mean, standard deviation, min, quartiles and max for each numeric column.'],
      ],
      videos: [cx('Understanding your data'), cx('EDA using univariate analysis'), cx('EDA using bivariate and multivariate analysis')],
    },
    {
      slug: 'ml-missing-values', track: 'Data & Features', level: 'Beginner', mins: 7, title: 'Handling missing values',
      summary: 'Drop, fill, or predict them',
      oneLine: 'Missing values must be removed or filled, because most models can’t handle empty cells.',
      why: 'Real data is always messy; this question checks practical experience.',
      steps: [
        ['Measure it', 'What % of each column is missing? Is it random or is there a reason?'],
        ['Drop', 'Drop rows if very few are missing; drop a column if most of it is missing.'],
        ['Simple fill', 'Numbers → mean or median. Categories → most frequent value or “Unknown”.'],
        ['Smarter fill', 'KNN imputer or a model that predicts the missing value.'],
        ['Add a flag', 'A column “was_missing” can help — missingness itself can carry information.'],
      ],
      analogy: 'If a few students forgot to write their age on a form, you can skip those forms, write the class average, or guess from their date of birth.',
      hinglish: 'Kuch values khali hain? Thodi hain toh rows hata do, warna average/median ya sabse common value se bhar do.',
      code: `from sklearn.impute import SimpleImputer
num_imputer = SimpleImputer(strategy="median")
X_train[["age"]] = num_imputer.fit_transform(X_train[["age"]])
X_test[["age"]] = num_imputer.transform(X_test[["age"]])  # same median`, lang: 'python',
      codeNote: 'Learn the median from training data only, then apply the same value to test data.',
      points: ['Median is safer than mean when there are outliers', 'Tree models like XGBoost can handle missing values natively'],
      mistakes: ['Filling with the mean of the whole dataset (leakage)'],
      say: '“First I check how much is missing and why. If it’s tiny I drop rows; if a column is mostly empty I drop it. Otherwise I impute — median for skewed numbers, most frequent for categories, or KNN/model-based imputation — fitted only on training data, and sometimes add a missing-indicator feature.”',
      qa: [
        ['Mean or median imputation — which is better?', 'Median when the column is skewed or has outliers; mean when it is roughly symmetric.'],
        ['Why add a “was missing” column?', 'Because the fact that a value is missing can be predictive — e.g. customers who skip the income field may behave differently.'],
      ],
      videos: [cx('handling missing data')],
    },
    {
      slug: 'ml-encoding', track: 'Data & Features', level: 'Beginner', mins: 7, title: 'Encoding categorical data',
      summary: 'One-hot, label and ordinal encoding',
      oneLine: 'Models need numbers, so we convert text categories (like city names) into numbers in a smart way.',
      why: 'Wrong encoding quietly ruins models — a common interview check.',
      steps: [
        ['Ordinal encoding', 'For categories with an order: small=0, medium=1, large=2.'],
        ['One-hot encoding', 'For categories without order: one 0/1 column per value (is_Delhi, is_Mumbai…).'],
        ['Label encoding', 'Turn the target labels into 0, 1, 2… (used for y, not usually for X).'],
        ['Many categories?', 'Thousands of values (like pincode) → target encoding, frequency encoding or embeddings.'],
      ],
      analogy: 'If you number cities Delhi=1, Mumbai=2, Pune=3, the model thinks Pune is “three times” Delhi. One-hot avoids that false order.',
      hinglish: 'Jahan order hai (small, medium, large) wahan number do. Jahan order nahi (shahar ke naam) wahan one-hot — har value ka alag 0/1 column.',
      code: `import pandas as pd
df = pd.DataFrame({"city": ["Delhi", "Pune", "Delhi"]})
pd.get_dummies(df, columns=["city"])
#    city_Delhi  city_Pune
# 0      True      False
# 1     False       True`, lang: 'python',
      codeNote: 'Each city becomes its own yes/no column, so no fake ordering is created.',
      points: ['Drop one dummy column for linear models to avoid the dummy variable trap', 'Tree models handle ordinal encoding fine', 'Unseen categories at test time need handle_unknown="ignore"'],
      mistakes: ['Label-encoding city names for a linear model'],
      say: '“For nominal categories I use one-hot encoding; for ordered ones, ordinal encoding. For very high-cardinality columns I use target or frequency encoding. I fit encoders on training data and handle unseen categories safely.”',
      qa: [
        ['One-hot vs label encoding?', 'One-hot creates a binary column per category and implies no order. Label/ordinal encoding uses one integer column and implies an order, so use it only when an order exists.'],
        ['What is the dummy variable trap?', 'With all one-hot columns, one can be predicted from the others, causing multicollinearity in linear models. Dropping one column fixes it.'],
      ],
      videos: [cx('one hot encoding')],
    },
    {
      slug: 'ml-scaling', track: 'Data & Features', level: 'Beginner', mins: 6, title: 'Feature scaling: standardisation vs normalisation',
      summary: 'Putting features on the same scale',
      oneLine: 'Scaling puts features on a similar range so that big numbers (like salary) don’t drown small ones (like age).',
      why: 'Needed for KNN, SVM, linear models, neural networks and gradient descent.',
      steps: [
        ['The problem', 'Salary (50,000) and age (25) are on very different scales. Distance-based models get confused.'],
        ['Standardisation', '(x − mean) / std → mean 0, std 1. Good default, handles outliers better.'],
        ['Normalisation (min-max)', '(x − min) / (max − min) → values between 0 and 1. Good for images or bounded data.'],
        ['When not needed', 'Tree models (decision tree, random forest, XGBoost) don’t care about scale.'],
      ],
      analogy: 'Comparing a cricket score (300) with a football score (3) is unfair until you convert both to “percent of a typical score”.',
      hinglish: 'Salary lakhon mein aur age 20-30 mein — model salary ko hi important samjhega. Scaling se dono ko barabar ke scale pe laate hain.',
      code: `from sklearn.preprocessing import StandardScaler
scaler = StandardScaler().fit(X_train)   # learn mean/std from train
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)`, lang: 'python',
      codeNote: 'Same pattern as always: fit on train, transform both.',
      points: ['Scaling speeds up gradient descent', 'RobustScaler uses median/IQR — good with outliers'],
      mistakes: ['Scaling before the train-test split'],
      say: '“Standardisation centres features to mean 0 and unit variance; normalisation rescales to 0–1. I scale for distance-based and gradient-based models like KNN, SVM, linear models and neural nets, but not for tree-based models. I always fit the scaler on training data only.”',
      qa: [
        ['Which models need feature scaling?', 'KNN, K-Means, SVM, PCA, linear/logistic regression with regularisation, and neural networks. Tree-based models don’t.'],
        ['Standardisation vs normalisation?', 'Standardisation gives mean 0 and std 1 and keeps outliers informative; normalisation squeezes values into 0–1 and is sensitive to outliers.'],
      ],
      videos: [cx('feature scaling standardization')],
    },
    {
      slug: 'ml-outliers', track: 'Data & Features', level: 'Intermediate', mins: 6, title: 'Detecting and handling outliers',
      summary: 'IQR, z-score, cap or remove',
      oneLine: 'Outliers are values far away from the rest; you find them with simple rules and then remove, cap or keep them on purpose.',
      why: 'Outliers can wreck linear models and averages.',
      steps: [
        ['Spot them', 'Box plots and scatter plots show them quickly.'],
        ['IQR rule', 'Q1 − 1.5×IQR and Q3 + 1.5×IQR are the fences; outside = outlier.'],
        ['Z-score rule', 'More than 3 standard deviations from the mean (for roughly normal data).'],
        ['Decide', 'Data error → fix or drop. Real but extreme → cap (winsorise), log-transform, or use a robust model.'],
      ],
      analogy: 'A 7-foot student in a class photo is real — don’t delete him, but don’t let him decide the “average height” either.',
      hinglish: 'Bahut alag value ho toh pehle socho — galti hai ya sach? Galti hai toh hatao, sach hai toh cap karo ya log lagao.',
      code: `q1, q3 = df["income"].quantile([0.25, 0.75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
df["income"] = df["income"].clip(low, high)   # cap, don't delete`, lang: 'python',
      codeNote: 'clip() caps values at the fences instead of throwing rows away.',
      points: ['Fraud detection: outliers ARE the signal — don’t remove them', 'Tree models are fairly robust to outliers'],
      mistakes: ['Deleting every outlier automatically'],
      say: '“I detect outliers with box plots, the IQR rule or z-scores, then check whether they’re errors or genuine. Errors I fix or remove; genuine extremes I cap, transform with a log, or handle with robust models — and in anomaly problems the outliers are exactly what we want.”',
      qa: [
        ['How does the IQR method work?', 'IQR = Q3 − Q1. Points below Q1 − 1.5×IQR or above Q3 + 1.5×IQR are flagged as outliers.'],
        ['Should you always remove outliers?', 'No. They may be real and important — like fraud or rare diseases. Investigate first.'],
      ],
      videos: [cx('outlier detection IQR')],
    },
    {
      slug: 'ml-feature-engineering', track: 'Data & Features', level: 'Intermediate', mins: 8, title: 'Feature engineering and feature selection',
      summary: 'Creating better columns and dropping useless ones',
      oneLine: 'Feature engineering creates new helpful columns from raw data; feature selection removes columns that don’t help.',
      why: 'Good features often matter more than a fancier model.',
      steps: [
        ['Create from dates', 'Day of week, month, “is weekend”, days since signup.'],
        ['Combine columns', 'price per sq ft = price ÷ area; BMI = weight ÷ height².'],
        ['Transform', 'Log of skewed values, bins for age groups.'],
        ['Select', 'Drop columns with no variance, very high correlation with another column, or low importance.'],
        ['Methods', 'Filter (correlation, chi-square), wrapper (recursive feature elimination), embedded (Lasso, tree importance).'],
      ],
      analogy: 'A cricket selector doesn’t just look at runs; “runs per ball” (strike rate) is a more useful feature.',
      hinglish: 'Naye kaam ke columns banao (jaise price per sq ft) aur bekaar columns hata do — model ko seedha kaam ki cheez do.',
      code: `df["signup_date"] = pd.to_datetime(df["signup_date"])
df["signup_month"] = df["signup_date"].dt.month
df["is_weekend"] = df["signup_date"].dt.dayofweek >= 5
df["price_per_sqft"] = df["price"] / df["area"]`, lang: 'python',
      codeNote: 'Three new columns from data you already had — models often learn much faster from them.',
      points: ['Domain knowledge creates the best features', 'Fewer features = faster, simpler, less overfitting', 'Curse of dimensionality: too many features need much more data'],
      mistakes: ['Creating features using the target (leakage)'],
      say: '“Feature engineering uses domain knowledge to create informative features — date parts, ratios, aggregations, transformations. Feature selection removes noisy or redundant ones using filter, wrapper or embedded methods like Lasso or tree importances, which reduces overfitting and speeds up training.”',
      qa: [
        ['What is the curse of dimensionality?', 'As the number of features grows, data becomes sparse and distances less meaningful, so models need far more data and overfit more easily.'],
        ['Filter vs wrapper vs embedded feature selection?', 'Filter uses statistics independent of the model (correlation). Wrapper tries feature subsets with a model (RFE). Embedded selects during training (Lasso, tree importance).'],
      ],
      videos: [cx('feature engineering'), cx('feature selection')],
    },
    {
      slug: 'ml-imbalanced', track: 'Data & Features', level: 'Intermediate', mins: 7, title: 'Imbalanced data',
      summary: 'When one class is rare (fraud, disease)',
      oneLine: 'Imbalanced data means one class is very rare, so a lazy model can score high accuracy by always predicting the common class.',
      why: 'Fraud, churn and medical problems are all imbalanced — very common interview topic.',
      steps: [
        ['Notice it', 'Check class counts. 99% “not fraud” is a red flag.'],
        ['Use better metrics', 'Precision, recall, F1, PR-AUC — not accuracy.'],
        ['Rebalance', 'Oversample the rare class (SMOTE), undersample the common one, or use class_weight="balanced".'],
        ['Tune the threshold', 'Move the 0.5 cut-off to catch more rare cases.'],
      ],
      analogy: 'A security guard who says “nobody is a thief” is right 99.9% of the time — and completely useless.',
      hinglish: 'Agar 99% log normal hain aur model har baar “normal” bol de, toh 99% accuracy aayegi par kaam ka nahi. Isliye recall/F1 dekho.',
      code: `from sklearn.linear_model import LogisticRegression
model = LogisticRegression(class_weight="balanced", max_iter=1000)
model.fit(X_train, y_train)`, lang: 'python',
      codeNote: 'class_weight="balanced" makes mistakes on the rare class cost more during training.',
      points: ['Apply SMOTE only to training data, after the split', 'Stratified splits keep the rare class in every fold'],
      mistakes: ['Reporting accuracy on imbalanced data', 'Oversampling before splitting (duplicates leak into test)'],
      say: '“With imbalanced data I avoid accuracy and use recall, precision, F1 or PR-AUC. I try class weights, resampling like SMOTE on the training set only, stratified splits, and tune the decision threshold based on the business cost of false negatives versus false positives.”',
      qa: [
        ['How do you handle an imbalanced dataset?', 'Proper metrics, class weights, over/undersampling (SMOTE) on training data only, more minority data if possible, and threshold tuning.'],
        ['What is SMOTE?', 'Synthetic Minority Oversampling Technique: creates new minority examples by interpolating between existing nearby minority points.'],
      ],
      videos: [cx('imbalanced data SMOTE')],
    },

    // ====================================================== Supervised Learning
    {
      slug: 'ml-linear-regression', track: 'Supervised Learning', level: 'Beginner', mins: 9, title: 'Linear regression',
      summary: 'Fitting the best straight line',
      oneLine: 'Linear regression predicts a number by drawing the best straight line through the data.',
      why: 'The first algorithm everyone learns — and interviewers love asking its assumptions.',
      steps: [
        ['The line', 'ŷ = m·x + c. m is the slope (weight), c is the intercept (bias).'],
        ['The error', 'For each point, error = actual − predicted.'],
        ['Best line', 'The one with the smallest Mean Squared Error (average of squared errors).'],
        ['Many features', 'Multiple linear regression: ŷ = w1·x1 + w2·x2 + … + b.'],
        ['Read the weights', 'Each weight says how much the prediction changes when that feature increases by 1.'],
      ],
      analogy: 'Stretch a thread across scattered dots so it stays as close as possible to all of them.',
      hinglish: 'Data ke points ke beech se ek seedhi line kheencho jo sabke sabse paas ho — wahi linear regression hai.',
      code: `from sklearn.linear_model import LinearRegression
model = LinearRegression().fit(X_train, y_train)
print(model.coef_, model.intercept_)   # weights and bias
print(model.score(X_test, y_test))     # R² on test data`, lang: 'python',
      codeNote: 'coef_ tells you how much each feature pushes the price up or down.',
      points: ['Assumes a straight-line relationship', 'Sensitive to outliers', 'Fast, simple and easy to explain'],
      mistakes: ['Using it when the relationship is clearly curved'],
      say: '“Linear regression models the target as a weighted sum of features plus a bias, and finds the weights that minimise mean squared error — using the normal equation or gradient descent. It assumes linearity, independent errors, constant error variance and little multicollinearity.”',
      qa: [
        ['What are the assumptions of linear regression?', 'Linear relationship, independent errors, constant variance of errors (homoscedasticity), normally distributed errors, and low multicollinearity.'],
        ['What is multicollinearity and why is it a problem?', 'When features are highly correlated with each other. Weights become unstable and hard to interpret. Check with VIF; fix by dropping/combining features or using Ridge.'],
        ['What does R² mean?', 'The share of the target’s variation explained by the model: 1 is perfect, 0 is no better than predicting the mean.'],
      ],
      videos: [cx('simple linear regression'), cx('multiple linear regression')],
    },
    {
      slug: 'ml-gradient-descent', track: 'Supervised Learning', level: 'Intermediate', mins: 9, title: 'Gradient descent',
      summary: 'How models learn step by step',
      oneLine: 'Gradient descent finds the best weights by repeatedly taking small steps in the direction that lowers the error the most.',
      why: 'Every neural network and many ML models train this way.',
      steps: [
        ['Start random', 'Begin with random weights.'],
        ['Measure the loss', 'How wrong are predictions right now?'],
        ['Find the slope', 'The gradient tells which way the loss goes up.'],
        ['Step downhill', 'new weight = old weight − learning rate × gradient.'],
        ['Repeat', 'Until the loss stops falling. Each full pass over data = one epoch.'],
      ],
      analogy: 'Walking down a foggy hill: you can’t see the bottom, so you feel the slope with your feet and take small steps downward.',
      hinglish: 'Dhundh mein pahad se neeche utarna hai — pair se dhalaan mehsoos karo aur chhote kadam neeche ki taraf lo. Yahi gradient descent hai.',
      code: `w, b, lr = 0.0, 0.0, 0.01
for epoch in range(1000):
    y_pred = w * x + b
    dw = (-2 / n) * sum(x * (y - y_pred))   # slope for w
    db = (-2 / n) * sum(y - y_pred)         # slope for b
    w, b = w - lr * dw, b - lr * db`, lang: 'python',
      codeNote: 'Each loop nudges w and b a little bit downhill on the error surface.',
      points: ['Batch GD: whole data per step (stable, slow)', 'Stochastic GD: one row per step (fast, noisy)', 'Mini-batch: a small batch per step (best of both — used in deep learning)'],
      mistakes: ['Learning rate too high → loss jumps around or explodes', 'Learning rate too low → takes forever'],
      say: '“Gradient descent iteratively updates parameters opposite to the gradient of the loss, scaled by a learning rate. Batch uses all data per step, stochastic uses one sample, and mini-batch uses small batches, which is the standard in deep learning. The learning rate is the key hyperparameter.”',
      qa: [
        ['What happens if the learning rate is too high or too low?', 'Too high: it overshoots and may diverge. Too low: very slow training and may get stuck.'],
        ['Batch vs stochastic vs mini-batch gradient descent?', 'Batch uses the full dataset per update (smooth but slow), SGD uses one example (fast, noisy), mini-batch uses small groups (efficient on GPUs and stable).'],
        ['What is a local minimum?', 'A low point that isn’t the lowest overall. Noise from SGD and momentum help escape them; for convex losses like linear regression there is only one minimum.'],
      ],
      videos: [cx('gradient descent'), cx('types of gradient descent')],
    },
    {
      slug: 'ml-regularization', track: 'Supervised Learning', level: 'Intermediate', mins: 8, title: 'Polynomial regression and regularisation (Ridge, Lasso)',
      summary: 'Curves, and stopping weights from going wild',
      oneLine: 'Polynomial regression fits curves; regularisation adds a penalty for big weights so the model doesn’t overfit.',
      why: 'Classic follow-up to linear regression and overfitting questions.',
      steps: [
        ['Curves', 'Add x², x³… as new features — the line can now bend.'],
        ['Risk', 'High degree curves wiggle through every point → overfitting.'],
        ['Ridge (L2)', 'Adds λ × sum of squared weights. Shrinks all weights smoothly.'],
        ['Lasso (L1)', 'Adds λ × sum of absolute weights. Can make some weights exactly 0 → removes features.'],
        ['Elastic Net', 'A mix of both. λ (alpha) controls how strong the penalty is.'],
      ],
      analogy: 'Regularisation is a budget: you can buy features (big weights), but each one costs, so you keep only what really matters.',
      hinglish: 'Bade weights pe jurmana lagao — Ridge sabko thoda chhota karta hai, Lasso faltu features ko seedha zero kar deta hai.',
      code: `from sklearn.linear_model import Ridge, Lasso
ridge = Ridge(alpha=1.0).fit(X_train_s, y_train)
lasso = Lasso(alpha=0.1).fit(X_train_s, y_train)
print((lasso.coef_ == 0).sum(), "features dropped by Lasso")`, lang: 'python',
      codeNote: 'Lasso sets some coefficients to exactly zero — automatic feature selection.',
      points: ['Scale features before regularising', 'Tune alpha with cross-validation', 'Ridge handles correlated features better'],
      mistakes: [],
      say: '“Regularisation adds a penalty on weight size to the loss to reduce overfitting. L2/Ridge shrinks all weights and handles multicollinearity; L1/Lasso can zero out weights, doing feature selection. Elastic Net combines both, and alpha controls the strength.”',
      qa: [
        ['L1 vs L2 regularisation?', 'L1 (Lasso) penalises absolute weights and can make them exactly zero — sparse models. L2 (Ridge) penalises squared weights and shrinks them smoothly without zeroing.'],
        ['Why does regularisation reduce overfitting?', 'It discourages large weights, which keeps the model simpler and less sensitive to noise in the training data.'],
      ],
      videos: [cx('polynomial regression'), cx('ridge regression'), cx('lasso regression')],
    },
    {
      slug: 'ml-logistic-regression', track: 'Supervised Learning', level: 'Beginner', mins: 8, title: 'Logistic regression',
      summary: 'Yes/no predictions with probabilities',
      oneLine: 'Logistic regression predicts the probability of “yes” (spam, fraud, will buy) and then turns it into a class using a cut-off.',
      why: 'The most common baseline for classification problems.',
      steps: [
        ['Linear score', 'z = w·x + b, just like linear regression.'],
        ['Squash it', 'sigmoid(z) = 1 / (1 + e^−z) turns any number into 0–1, a probability.'],
        ['Decide', 'If probability ≥ 0.5 → class 1, else class 0. The cut-off can be changed.'],
        ['Train', 'Minimise log loss (cross-entropy), which punishes confident wrong answers hard.'],
        ['Many classes', 'Softmax / one-vs-rest extends it beyond two classes.'],
      ],
      analogy: 'A weather app says “70% chance of rain” and you decide to carry an umbrella if it’s above 50%.',
      hinglish: 'Pehle probability nikalta hai (jaise 70% spam), phir cut-off se decide karta hai — 50% se upar toh spam.',
      code: `from sklearn.linear_model import LogisticRegression
clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
proba = clf.predict_proba(X_test)[:, 1]   # chance of class 1
pred = (proba >= 0.3).astype(int)         # custom threshold`, lang: 'python',
      codeNote: 'Lowering the threshold to 0.3 catches more positives (higher recall) at the cost of more false alarms.',
      points: ['It is a classifier despite the name', 'Coefficients are easy to explain (log-odds)', 'Needs scaled features for regularisation to be fair'],
      mistakes: ['Using MSE as the loss'],
      say: '“Logistic regression computes a linear score, passes it through the sigmoid to get a probability, and classifies using a threshold. It is trained with log loss, which is convex. It’s fast, interpretable, and a strong baseline; softmax extends it to multiple classes.”',
      qa: [
        ['Why is it called regression if it is a classifier?', 'It regresses the log-odds of the positive class — a continuous value — which is then turned into a probability and a class.'],
        ['Why not use MSE as the loss?', 'With the sigmoid, MSE gives a non-convex loss with many local minima; log loss is convex and penalises confident mistakes strongly.'],
      ],
      videos: [cx('logistic regression')],
    },
    {
      slug: 'ml-knn', track: 'Supervised Learning', level: 'Beginner', mins: 6, title: 'K-Nearest Neighbours (KNN)',
      summary: 'You are like your neighbours',
      oneLine: 'KNN predicts by looking at the K most similar training examples and taking a vote (or an average).',
      why: 'Simple to explain and a good test of “distance” intuition.',
      steps: [
        ['Store the data', 'No real training — KNN just keeps all examples.'],
        ['Measure distance', 'For a new point, compute distance to every stored point (usually Euclidean).'],
        ['Pick K closest', 'K is a number you choose, like 5.'],
        ['Vote', 'Classification: majority class. Regression: average value.'],
      ],
      analogy: 'To guess a new student’s favourite cricketer, ask the 5 students sitting nearest to them.',
      hinglish: 'Naye point ke sabse paas wale K padosi dekho — jo zyada padosi bolein, wahi answer.',
      code: `from sklearn.neighbors import KNeighborsClassifier
knn = KNeighborsClassifier(n_neighbors=5).fit(X_train_s, y_train)
knn.score(X_test_s, y_test)`, lang: 'python',
      codeNote: 'Note the _s: KNN needs scaled features because it uses distances.',
      points: ['Small K → noisy/overfit; large K → too smooth/underfit', 'Slow at prediction time on big data', 'Struggles with many features (curse of dimensionality)'],
      mistakes: ['Forgetting to scale features'],
      say: '“KNN is a lazy, instance-based algorithm: to predict, it finds the K nearest training points by a distance metric and takes a majority vote or average. It needs feature scaling, K is tuned by cross-validation, and prediction gets slow on large or high-dimensional data.”',
      qa: [
        ['How do you choose K?', 'Try several values with cross-validation; use an odd K for binary classification to avoid ties.'],
        ['Why is KNN called a lazy learner?', 'It does no work during training — all computation happens at prediction time.'],
      ],
      videos: [cx('KNN algorithm')],
    },
    {
      slug: 'ml-naive-bayes', track: 'Supervised Learning', level: 'Intermediate', mins: 7, title: 'Naive Bayes',
      summary: 'Fast probability-based classifier',
      oneLine: 'Naive Bayes uses probabilities (Bayes’ rule) to pick the most likely class, assuming each feature is independent.',
      why: 'Classic for spam filtering and text classification.',
      steps: [
        ['Bayes’ rule', 'P(class | data) ∝ P(data | class) × P(class).'],
        ['Naive assumption', 'Treat every feature (word) as independent, so we can just multiply their probabilities.'],
        ['Count from data', 'How often does “lottery” appear in spam vs normal mail?'],
        ['Pick the winner', 'The class with the highest score wins.'],
      ],
      analogy: 'If an email has “free”, “lottery” and “click”, each word raises the spam suspicion; Naive Bayes multiplies those suspicions.',
      hinglish: 'Har word ka spam hone ka chance alag se dekho aur multiply kar do — “naive” kyunki maan lete hain words ek doosre pe depend nahi karte.',
      code: `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
vec = CountVectorizer()
X = vec.fit_transform(emails)
nb = MultinomialNB().fit(X, labels)`, lang: 'python',
      codeNote: 'Word counts in, spam/not-spam out — trains in milliseconds.',
      points: ['Very fast and works with little data', 'Great baseline for text', 'Laplace smoothing avoids zero probabilities for unseen words'],
      mistakes: [],
      say: '“Naive Bayes applies Bayes’ theorem with the naive assumption that features are conditionally independent given the class. It’s extremely fast, works well for text like spam detection, and uses Laplace smoothing to handle unseen words.”',
      qa: [
        ['Why is it called “naive”?', 'Because it assumes features are independent given the class, which is rarely true — yet it still works well in practice.'],
        ['What is Laplace smoothing?', 'Adding a small count (like 1) to every word so a word never seen in training doesn’t make the whole probability zero.'],
      ],
      videos: [cx('naive bayes')],
    },
    {
      slug: 'ml-svm', track: 'Supervised Learning', level: 'Intermediate', mins: 8, title: 'Support Vector Machines (SVM)',
      summary: 'The widest road between classes',
      oneLine: 'SVM draws the boundary that keeps the widest possible gap (margin) between two classes.',
      why: 'Common theory question: margins, support vectors and the kernel trick.',
      steps: [
        ['Many lines possible', 'Lots of lines can separate two groups.'],
        ['Pick the widest margin', 'SVM chooses the line with the biggest gap to the nearest points.'],
        ['Support vectors', 'The few closest points that decide where the boundary goes.'],
        ['Soft margin (C)', 'Allows a few mistakes. Small C = wider, more forgiving margin.'],
        ['Kernel trick', 'For curved boundaries, kernels (RBF, polynomial) act as if data were in higher dimensions.'],
      ],
      analogy: 'Building the widest road between two villages so neither village is too close to the traffic.',
      hinglish: 'Do groups ke beech sabse chauda raasta banao — wahi SVM ki boundary hai. Kernel se curved boundary bhi ban jaati hai.',
      code: `from sklearn.svm import SVC
svm = SVC(kernel="rbf", C=1.0, gamma="scale").fit(X_train_s, y_train)`, lang: 'python',
      codeNote: 'RBF kernel handles curved boundaries; scale features first.',
      points: ['Works well on small/medium, high-dimensional data', 'Slow on very large datasets', 'Needs feature scaling'],
      mistakes: [],
      say: '“SVM finds the maximum-margin hyperplane between classes; only the support vectors define it. The C parameter trades margin width against training errors, and kernels like RBF let it learn non-linear boundaries without explicitly mapping to higher dimensions.”',
      qa: [
        ['What are support vectors?', 'The training points closest to the decision boundary; they alone determine where the boundary lies.'],
        ['What is the kernel trick?', 'Computing similarities as if data were mapped to a higher-dimensional space, so a linear separator there becomes a curved boundary in the original space — without doing the expensive mapping.'],
      ],
      videos: [cx('SVM support vector machine')],
    },
    {
      slug: 'ml-decision-tree', track: 'Supervised Learning', level: 'Beginner', mins: 8, title: 'Decision trees',
      summary: 'A flowchart of yes/no questions',
      oneLine: 'A decision tree splits data with a series of yes/no questions until each group is mostly one answer.',
      why: 'Basis of random forest and XGBoost — very commonly asked.',
      steps: [
        ['Ask the best question', 'Choose the split (e.g. “income > 50k?”) that separates classes best.'],
        ['Measure “best”', 'Gini impurity or entropy (information gain) for classification, MSE for regression.'],
        ['Repeat on each branch', 'Keep splitting until leaves are pure or a limit is reached.'],
        ['Predict', 'Follow the questions down to a leaf and read its answer.'],
        ['Control size', 'max_depth, min_samples_leaf or pruning stop it from memorising.'],
      ],
      analogy: 'The game “20 questions”: each smart question cuts the possibilities down.',
      hinglish: 'Haan/na waale sawaal poochte jao — jaise “income 50k se zyada?” — jab tak answer saaf na ho jaaye.',
      code: `from sklearn.tree import DecisionTreeClassifier
tree = DecisionTreeClassifier(max_depth=4, min_samples_leaf=20)
tree.fit(X_train, y_train)`, lang: 'python',
      codeNote: 'max_depth=4 keeps the tree small enough to generalise (and to read).',
      points: ['No scaling needed', 'Easy to explain', 'Deep trees overfit badly'],
      mistakes: ['Letting the tree grow fully with default settings'],
      say: '“A decision tree recursively splits data on the feature and threshold that most reduce impurity — Gini or entropy for classification, MSE for regression. It’s interpretable and needs no scaling, but overfits if grown deep, so I limit depth or prune — or use ensembles.”',
      qa: [
        ['Gini impurity vs entropy?', 'Both measure how mixed a node is. Gini is slightly faster to compute; entropy comes from information theory. They usually give similar trees.'],
        ['How do you stop a tree from overfitting?', 'Limit max_depth, set min_samples_split/leaf, prune, or use ensembles like random forests.'],
      ],
      videos: [cx('decision tree')],
    },
    {
      slug: 'ml-random-forest', track: 'Supervised Learning', level: 'Intermediate', mins: 8, title: 'Random forest and bagging',
      summary: 'Many trees vote together',
      oneLine: 'A random forest trains many decision trees on random parts of the data and lets them vote — together they are far more accurate than one tree.',
      why: 'One of the most used algorithms in industry.',
      steps: [
        ['Bootstrap samples', 'Each tree gets a random sample of rows (with replacement).'],
        ['Random features', 'At each split, a tree only looks at a random subset of columns.'],
        ['Grow many trees', 'Hundreds of slightly different trees.'],
        ['Vote / average', 'Majority vote for classes, average for numbers.'],
        ['Bonus', 'Out-of-bag (OOB) rows give a free validation score; feature importance shows what matters.'],
      ],
      analogy: 'Asking 300 people separately and taking the majority answer beats trusting one confident friend.',
      hinglish: 'Ek tree galti kar sakta hai, par 300 alag-alag trees ka vote zyada sahi hota hai — yahi random forest hai.',
      code: `from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=300, oob_score=True, random_state=42)
rf.fit(X_train, y_train)
print(rf.oob_score_, rf.feature_importances_)`, lang: 'python',
      codeNote: 'oob_score_ is an honest estimate from rows each tree didn’t see.',
      points: ['Bagging mainly reduces variance (overfitting)', 'Works well with little tuning', 'Slower and less interpretable than one tree'],
      mistakes: [],
      say: '“Random forest is a bagging ensemble of decision trees: each tree trains on a bootstrap sample and considers random feature subsets at each split, and predictions are averaged or voted. This decorrelates the trees and greatly reduces variance compared with a single tree.”',
      qa: [
        ['Why is a random forest better than one decision tree?', 'Averaging many decorrelated trees cancels out their individual errors, reducing variance and overfitting.'],
        ['What is bagging?', 'Bootstrap aggregating: train models on random samples with replacement and combine their predictions.'],
      ],
      videos: [cx('random forest'), cx('bagging ensemble')],
    },
    {
      slug: 'ml-boosting', track: 'Supervised Learning', level: 'Advanced', mins: 10, title: 'Boosting: AdaBoost, Gradient Boosting, XGBoost',
      summary: 'Trees that fix each other’s mistakes',
      oneLine: 'Boosting builds models one after another, each new model focusing on the mistakes of the previous ones.',
      why: 'XGBoost/LightGBM win most tabular-data problems — expect questions comparing bagging and boosting.',
      steps: [
        ['Start simple', 'Train a small (weak) model.'],
        ['Find mistakes', 'See where it was wrong.'],
        ['Fix them', 'AdaBoost gives wrong rows more weight; Gradient Boosting fits the next tree to the remaining errors (residuals).'],
        ['Add up', 'Final prediction = sum of all trees, each scaled by a learning rate.'],
        ['XGBoost/LightGBM', 'Fast, regularised versions with missing-value handling and early stopping.'],
      ],
      analogy: 'A relay where each runner starts exactly where the last one fell short.',
      hinglish: 'Pehla model galti karta hai, doosra sirf un galtiyon ko theek karta hai, teesra bachi hui ko — sab milke strong ban jaate hain.',
      code: `from xgboost import XGBClassifier
xgb = XGBClassifier(n_estimators=500, learning_rate=0.05, max_depth=4,
                    subsample=0.8, colsample_bytree=0.8, early_stopping_rounds=30)
xgb.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)`, lang: 'python',
      codeNote: 'Early stopping stops adding trees when validation score stops improving.',
      points: ['Boosting mainly reduces bias', 'Lower learning rate + more trees = usually better', 'Can overfit noisy data if not regularised'],
      mistakes: [],
      say: '“Boosting trains weak learners sequentially, each correcting the previous errors — AdaBoost reweights misclassified points, gradient boosting fits trees to residuals using gradients of the loss. XGBoost and LightGBM add regularisation, speed and missing-value handling, and dominate tabular problems.”',
      qa: [
        ['Bagging vs boosting?', 'Bagging trains models independently in parallel on random samples and averages them — reduces variance. Boosting trains sequentially, each fixing the last one’s errors — reduces bias.'],
        ['Why is XGBoost so popular?', 'It is fast, regularised, handles missing values, supports early stopping, and gives top accuracy on structured data with modest tuning.'],
      ],
      videos: [cx('AdaBoost'), cx('gradient boosting'), cx('XGBoost')],
    },

    // ====================================================== Unsupervised
    {
      slug: 'ml-kmeans', track: 'Unsupervised Learning', level: 'Beginner', mins: 7, title: 'K-Means clustering',
      summary: 'Grouping similar points',
      oneLine: 'K-Means splits data into K groups so that points in the same group are close to that group’s centre.',
      why: 'The most asked clustering algorithm.',
      steps: [
        ['Choose K', 'How many groups you want.'],
        ['Place K centres', 'Randomly (or smartly with k-means++).'],
        ['Assign', 'Each point joins its nearest centre.'],
        ['Move centres', 'Each centre moves to the average of its points.'],
        ['Repeat', 'Until centres stop moving.'],
      ],
      analogy: 'Placing K ice-cream stalls in a park so that everyone walks the least to the nearest stall.',
      hinglish: 'K centres rakho, har point ko paas wale centre se jodo, centre ko beech mein khiskao — baar baar, jab tak sab set na ho jaaye.',
      code: `from sklearn.cluster import KMeans
inertia = [KMeans(n_clusters=k, n_init=10).fit(X_s).inertia_ for k in range(1, 10)]
# plot inertia vs k and look for the "elbow"`, lang: 'python',
      codeNote: 'The elbow method: inertia drops fast, then flattens — the bend is a good K.',
      points: ['Scale features first', 'Assumes round, similar-sized clusters', 'Choose K with elbow or silhouette score'],
      mistakes: [],
      say: '“K-Means iteratively assigns points to the nearest of K centroids and recomputes centroids as cluster means, minimising within-cluster variance. I choose K with the elbow method or silhouette score, scale features first, and use k-means++ initialisation.”',
      qa: [
        ['How do you choose K?', 'Elbow method on inertia, silhouette score, and business sense (how many segments are useful).'],
        ['What are K-Means’ limitations?', 'You must pick K, it assumes spherical similar-size clusters, is sensitive to outliers and scale, and can land in different results from different starts.'],
      ],
      videos: [cx('K means clustering')],
    },
    {
      slug: 'ml-hierarchical-dbscan', track: 'Unsupervised Learning', level: 'Intermediate', mins: 7, title: 'Hierarchical clustering and DBSCAN',
      summary: 'Clusters without picking K, any shape',
      oneLine: 'Hierarchical clustering builds a family tree of clusters; DBSCAN finds dense areas of any shape and marks lonely points as noise.',
      why: 'Shows you know K-Means is not the only option.',
      steps: [
        ['Hierarchical (agglomerative)', 'Start with every point alone, keep merging the two closest clusters.'],
        ['Dendrogram', 'The merge tree — cut it at a height to get clusters.'],
        ['DBSCAN idea', 'A cluster is a dense region; needs eps (radius) and min_samples.'],
        ['Noise', 'Points in sparse areas are labelled −1 (outliers).'],
      ],
      analogy: 'DBSCAN is like spotting crowds at a mela from a drone — dense crowds are groups, the people standing alone are noise.',
      hinglish: 'DBSCAN bheed dhoondhta hai — jahan log ghane hain wo group, jo akela khada hai wo noise. K pehle se batana nahi padta.',
      code: `from sklearn.cluster import DBSCAN
labels = DBSCAN(eps=0.5, min_samples=5).fit_predict(X_s)
print(set(labels))   # -1 means noise`, lang: 'python',
      codeNote: 'No K needed; −1 marks outliers.',
      points: ['DBSCAN handles odd shapes and outliers', 'Hierarchical is slow on big data', 'Both are sensitive to their distance settings'],
      mistakes: [],
      say: '“Agglomerative clustering merges the closest clusters step by step and gives a dendrogram you can cut at any level. DBSCAN groups dense regions using eps and min_samples, finds arbitrarily shaped clusters, and labels sparse points as noise — no need to set K.”',
      qa: [
        ['When would you use DBSCAN instead of K-Means?', 'When clusters have irregular shapes, the number of clusters is unknown, or you need to detect outliers.'],
      ],
      videos: [cx('DBSCAN'), cx('hierarchical clustering')],
    },
    {
      slug: 'ml-pca', track: 'Unsupervised Learning', level: 'Intermediate', mins: 8, title: 'PCA (dimensionality reduction)',
      summary: 'Fewer columns, most of the information',
      oneLine: 'PCA squeezes many features into a few new ones (principal components) that keep most of the information.',
      why: 'Used for speed, visualisation and removing correlated features.',
      steps: [
        ['Scale the data', 'PCA is affected by feature scale.'],
        ['Find the direction of most spread', 'That’s principal component 1.'],
        ['Next direction', 'At right angles to the first, with the next most spread — PC2, and so on.'],
        ['Keep a few', 'Keep enough components to explain ~90–95% of the variance.'],
      ],
      analogy: 'Taking a photo of a 3D object from the angle that shows the most detail — you lose a dimension but keep the important shape.',
      hinglish: '50 columns ko 5 naye columns mein daba do jo zyada se zyada jaankari rakhein — yahi PCA hai.',
      code: `from sklearn.decomposition import PCA
pca = PCA(n_components=0.95).fit(X_train_s)   # keep 95% variance
X_train_p = pca.transform(X_train_s)
print(pca.n_components_)`, lang: 'python',
      codeNote: 'Passing 0.95 lets PCA choose how many components keep 95% of the variance.',
      points: ['Components are hard to interpret', 'Removes multicollinearity', 'Great for 2D plots of high-dimensional data'],
      mistakes: ['Running PCA without scaling'],
      say: '“PCA is an unsupervised linear technique that projects data onto orthogonal directions of maximum variance. I scale features first and keep enough components to explain most of the variance, which speeds up models, removes correlation and helps visualise data — at the cost of interpretability.”',
      qa: [
        ['What does explained variance ratio mean?', 'The share of total variance each principal component captures; we sum them to decide how many to keep.'],
        ['Is PCA supervised?', 'No, it ignores the target and only looks at the features’ variance.'],
      ],
      videos: [cx('PCA principal component analysis')],
    },
    {
      slug: 'ml-recommenders', track: 'Unsupervised Learning', level: 'Advanced', mins: 8, title: 'Recommender systems basics',
      summary: 'Content-based vs collaborative filtering',
      oneLine: 'Recommenders suggest items either by similarity of the items (content-based) or by what similar users liked (collaborative filtering).',
      why: 'A favourite product-company case study (Netflix, Amazon, Flipkart).',
      steps: [
        ['Content-based', 'You watched action movies → recommend more action movies (item features).'],
        ['Collaborative filtering', 'People who liked what you liked also liked X → recommend X.'],
        ['Matrix factorisation', 'Learn hidden “taste” vectors for users and items from the ratings table.'],
        ['Hybrid', 'Real systems mix both, plus popularity and business rules.'],
        ['Cold start', 'New users/items have no history — use popularity or content features first.'],
      ],
      analogy: 'A shopkeeper who remembers your taste (content) and also says “customers like you bought this” (collaborative).',
      hinglish: 'Ya toh tumhari pasand jaisi cheezein dikhao (content), ya tum jaise logon ne jo pasand kiya wo dikhao (collaborative).',
      code: null,
      points: ['Evaluate with precision@K, recall@K, NDCG', 'Two-stage systems: candidate generation → ranking'],
      mistakes: [],
      say: '“Content-based filtering recommends items similar to what a user liked using item features; collaborative filtering uses patterns in user–item interactions, often via matrix factorisation. Production systems are hybrid, handle cold start with popularity or content signals, and use a retrieval-then-ranking pipeline.”',
      qa: [
        ['What is the cold start problem?', 'New users or items have no interaction history, so collaborative filtering can’t help; use popularity, onboarding questions or content features.'],
      ],
      videos: [cx('recommender system')],
    },

    // ====================================================== Evaluation & Deployment
    {
      slug: 'ml-regression-metrics', track: 'Evaluation & Deployment', level: 'Beginner', mins: 6, title: 'Regression metrics: MAE, MSE, RMSE, R²',
      summary: 'How wrong are the number predictions?',
      oneLine: 'Regression metrics measure how far predictions are from the real numbers.',
      why: 'You must pick and explain the right metric.',
      steps: [
        ['MAE', 'Average of absolute errors. Easy to read: “off by ₹2 lakh on average”.'],
        ['MSE', 'Average of squared errors. Punishes big mistakes more.'],
        ['RMSE', 'Square root of MSE — back in the original units.'],
        ['R²', 'How much of the variation the model explains (1 = perfect, 0 = same as guessing the average).'],
      ],
      analogy: 'MAE is the average miss in cricket throws; MSE gets extra angry about the one throw that went way off.',
      hinglish: 'MAE = average galti. MSE/RMSE badi galtiyon ko zyada saza dete hain. R² batata hai model kitna samjha.',
      code: `from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
mae = mean_absolute_error(y_test, y_pred)
rmse = mean_squared_error(y_test, y_pred) ** 0.5
r2 = r2_score(y_test, y_pred)`, lang: 'python',
      codeNote: 'Report MAE for humans, RMSE when big errors hurt, R² for “how much explained”.',
      points: ['RMSE ≥ MAE always', 'Adjusted R² penalises adding useless features'],
      mistakes: [],
      say: '“MAE is the average absolute error and is robust to outliers; MSE and RMSE square errors so large mistakes count more, and RMSE is in the target’s units. R² is the fraction of variance explained, and adjusted R² corrects for the number of features.”',
      qa: [
        ['MAE vs RMSE — which to use?', 'MAE when all errors matter equally and outliers shouldn’t dominate; RMSE when large errors are especially bad.'],
        ['Can R² be negative?', 'Yes, on test data, if the model is worse than simply predicting the mean.'],
      ],
      videos: [cx('regression metrics')],
    },
    {
      slug: 'ml-classification-metrics', track: 'Evaluation & Deployment', level: 'Beginner', mins: 10, title: 'Classification metrics: confusion matrix, precision, recall, F1, ROC-AUC',
      summary: 'Judging yes/no models correctly',
      oneLine: 'A confusion matrix counts the four kinds of right and wrong answers; precision, recall and F1 are built from it.',
      why: 'Asked in nearly every ML interview, often with a real scenario.',
      steps: [
        ['Confusion matrix', 'TP (caught), FP (false alarm), FN (missed), TN (correctly ignored).'],
        ['Precision = TP / (TP + FP)', 'Of everything we flagged, how many were right?'],
        ['Recall = TP / (TP + FN)', 'Of all real positives, how many did we catch?'],
        ['F1', 'Balance of precision and recall (harmonic mean).'],
        ['ROC-AUC', 'How well the model ranks positives above negatives across all thresholds (0.5 = random, 1 = perfect).'],
      ],
      analogy: 'A fishing net: precision = how many fish in your net are the kind you wanted; recall = how many of those fish in the lake you caught.',
      hinglish: 'Precision: jo pakda usme kitne sahi the. Recall: jo pakadne the usme se kitne pakde. Cancer test mein recall zaroori, spam filter mein precision.',
      code: `from sklearn.metrics import confusion_matrix, classification_report, roc_auc_score
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))   # precision, recall, f1
print(roc_auc_score(y_test, proba))`, lang: 'python',
      codeNote: 'classification_report prints precision, recall and F1 for every class at once.',
      points: ['Accuracy lies on imbalanced data', 'Cancer screening → recall; spam filter → precision', 'PR-AUC is better than ROC-AUC for very rare positives'],
      mistakes: ['Choosing a metric without thinking about the business cost'],
      say: '“I start from the confusion matrix. Precision is TP over predicted positives — important when false positives are costly, like spam. Recall is TP over actual positives — important when misses are costly, like disease screening. F1 balances them, and ROC-AUC measures ranking quality across thresholds.”',
      qa: [
        ['Precision vs recall with examples?', 'Precision matters when false alarms are expensive (marking real emails as spam). Recall matters when misses are dangerous (missing a cancer patient).'],
        ['Why is accuracy bad for imbalanced data?', 'A model that always predicts the majority class gets high accuracy but catches none of the rare cases.'],
        ['What does an AUC of 0.5 mean?', 'The model ranks positives no better than random guessing.'],
      ],
      videos: [cx('confusion matrix precision recall')],
    },
    {
      slug: 'ml-bias-variance', track: 'Evaluation & Deployment', level: 'Beginner', mins: 8, title: 'Overfitting, underfitting and the bias–variance trade-off',
      summary: 'Why models fail on new data',
      oneLine: 'Overfitting = the model memorises the training data. Underfitting = the model didn’t learn enough. We want the middle.',
      why: 'Almost every ML interview asks this, and it’s the #1 reason models fail in real use.',
      steps: [
        ['Train on old data', 'The model looks at examples and tries to find the pattern.'],
        ['Test on new data', 'Data it has never seen — the real exam.'],
        ['Overfitting', 'Great on old data, bad on new. It memorised even the random noise. (High variance.)'],
        ['Underfitting', 'Bad on both. The model is too simple. (High bias.)'],
        ['Fix', 'Overfit → more data, simpler model, regularisation, dropout. Underfit → bigger model, better features, train longer.'],
      ],
      analogy: 'Overfit = student who mugged up last year’s paper. Underfit = student who only read chapter names. Good fit = student who understood the concepts.',
      hinglish: 'Jo student sirf pichle saal ka paper ratt leta hai — overfit. Jo sirf chapter ke naam padhta hai — underfit. Jo concept samajhta hai — wahi naye paper mein bhi achha karta hai.',
      code: `print(model.score(X_train, y_train))  # 0.99  ← training
print(model.score(X_val, y_val))      # 0.71  ← new data
# big gap = overfitting`, lang: 'python',
      codeNote: '99% on seen data, 71% on new data — that 28-point gap is the warning sign.',
      points: ['Bias = error from wrong assumptions (too simple)', 'Variance = error from sensitivity to the training data (too complex)', 'Learning curves show which problem you have'],
      mistakes: [],
      say: '“Overfitting means high training accuracy but low validation accuracy — the model memorised noise; underfitting means both are low. Bias is error from oversimplified assumptions, variance from sensitivity to training data. I check the train–validation gap and fix overfitting with more data, regularisation or a simpler model.”',
      qa: [
        ['How do you know a model is overfitting?', 'Training score is much higher than validation score; a learning curve shows the gap clearly.'],
        ['Explain the bias–variance trade-off.', 'Simple models have high bias and low variance; complex models have low bias and high variance. We choose complexity that minimises total error on new data.'],
        ['Name four ways to reduce overfitting.', 'More data, regularisation (L1/L2), simpler model or fewer features, and cross-validation/early stopping (plus dropout in neural nets).'],
      ],
      videos: [cx('bias variance tradeoff overfitting')],
    },
    {
      slug: 'ml-cross-validation', track: 'Evaluation & Deployment', level: 'Intermediate', mins: 8, title: 'Cross-validation and hyperparameter tuning',
      summary: 'Trustworthy scores and better settings',
      oneLine: 'Cross-validation tests a model on several different splits, and hyperparameter tuning tries different settings to find the best one.',
      why: 'Shows you can report results honestly and tune models properly.',
      steps: [
        ['K-fold', 'Split data into K parts. Train on K−1, test on 1. Rotate K times and average.'],
        ['Stratified K-fold', 'Keeps class ratios the same in each fold.'],
        ['Hyperparameters', 'Settings you choose before training — like max_depth or learning rate (not learned from data).'],
        ['Grid search', 'Try every combination. Random search: try random ones (often faster).'],
        ['Bayesian search', 'Tools like Optuna learn which settings look promising.'],
      ],
      analogy: 'Judge a batsman on 5 matches, not one lucky innings.',
      hinglish: 'Ek split pe bharosa mat karo — 5 alag splits pe test karo aur average lo. Settings badal-badal ke best wali chuno.',
      code: `from sklearn.model_selection import GridSearchCV
grid = GridSearchCV(RandomForestClassifier(), {"max_depth": [4, 8, None], "n_estimators": [100, 300]},
                    cv=5, scoring="f1")
grid.fit(X_train, y_train)
print(grid.best_params_, grid.best_score_)`, lang: 'python',
      codeNote: 'Six combinations × 5 folds = 30 trainings, then the best settings are reported.',
      points: ['Parameters are learned; hyperparameters are chosen', 'Time series → TimeSeriesSplit', 'Keep a final untouched test set'],
      mistakes: [],
      say: '“K-fold cross-validation trains and evaluates K times on different folds and averages the scores, giving a more reliable estimate. I tune hyperparameters with grid, random or Bayesian search inside cross-validation, using stratified folds for classification and time-based splits for time series.”',
      qa: [
        ['Parameter vs hyperparameter?', 'Parameters are learned from data (weights). Hyperparameters are set before training (learning rate, tree depth, K in KNN).'],
        ['Grid search vs random search?', 'Grid tries every combination — thorough but slow. Random samples combinations — usually finds good settings much faster in large spaces.'],
      ],
      videos: [cx('cross validation'), cx('hyperparameter tuning GridSearchCV')],
    },
    {
      slug: 'ml-pipelines', track: 'Evaluation & Deployment', level: 'Intermediate', mins: 7, title: 'Scikit-learn pipelines',
      summary: 'Preprocessing + model as one object',
      oneLine: 'A pipeline chains every step — imputing, encoding, scaling, model — into one object, so the same steps always run in the same order.',
      why: 'Prevents leakage and makes deployment simple.',
      steps: [
        ['List the steps', 'Impute → encode → scale → model.'],
        ['ColumnTransformer', 'Apply different steps to number and text columns.'],
        ['Fit once', 'pipeline.fit(X_train, y_train) fits every step on training data only.'],
        ['Use everywhere', 'Same pipeline in cross-validation, tuning and production.'],
        ['Save it', 'joblib.dump(pipeline) and load it in your API.'],
      ],
      analogy: 'A factory assembly line: raw material goes in, every station always does its job in order, the product comes out.',
      hinglish: 'Saare steps ek line mein jod do — data andar, prediction bahar. Galti se leakage bhi nahi hota.',
      code: `from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
pre = ColumnTransformer([("num", StandardScaler(), num_cols),
                         ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols)])
pipe = Pipeline([("pre", pre), ("model", LogisticRegression(max_iter=1000))])
pipe.fit(X_train, y_train)`, lang: 'python',
      codeNote: 'One fit call trains preprocessing and model together, the right way.',
      points: ['Works with GridSearchCV (step__param names)', 'Saves you from “works in notebook, fails in prod”'],
      mistakes: [],
      say: '“I wrap preprocessing and the model in a scikit-learn Pipeline with a ColumnTransformer, so every transformation is fit only on training folds, reused identically at inference, tuned together with GridSearchCV, and saved as one artefact for deployment.”',
      qa: [
        ['Why use a pipeline?', 'It prevents data leakage during cross-validation, keeps preprocessing identical in training and production, and makes the model one deployable object.'],
      ],
      videos: [cx('sklearn pipeline')],
    },
    {
      slug: 'ml-deployment', track: 'Evaluation & Deployment', level: 'Advanced', mins: 8, title: 'Deploying and monitoring models (MLOps)',
      summary: 'From notebook to production',
      oneLine: 'A model is only useful when it runs reliably for real users — served via an API, versioned, and watched for drift.',
      why: 'Senior and product interviews always ask how you’d ship a model.',
      steps: [
        ['Package', 'Save the pipeline (joblib/ONNX) with its version.'],
        ['Serve', 'Wrap it in an API (FastAPI/Flask), containerise with Docker, or run batch jobs.'],
        ['Track experiments', 'MLflow or similar records data, code, parameters and scores.'],
        ['Monitor', 'Latency, errors, input data distribution and prediction quality.'],
        ['Retrain', 'When data drift or concept drift lowers performance; A/B test the new model.'],
      ],
      analogy: 'A car needs servicing after it leaves the showroom — models need monitoring after deployment.',
      hinglish: 'Model banana aadha kaam hai — usse API pe chalana, nazar rakhna aur data badle toh dobara train karna baaki aadha.',
      code: `from fastapi import FastAPI
import joblib
app = FastAPI()
pipe = joblib.load("model_v3.joblib")

@app.post("/predict")
def predict(row: dict):
    return {"score": float(pipe.predict_proba([row])[0][1])}`, lang: 'python',
      codeNote: 'Ten lines turn a saved pipeline into a prediction API.',
      points: ['Data drift: inputs change; concept drift: the input→output relationship changes', 'Shadow deploy or A/B test before full rollout', 'Batch vs real-time inference'],
      mistakes: [],
      say: '“I package the full pipeline with a version, serve it via a FastAPI service in Docker or as batch jobs, track experiments in MLflow, and monitor latency, input distributions and live performance. When drift appears I retrain and roll out with an A/B or shadow test.”',
      qa: [
        ['What is model drift?', 'Performance dropping over time because input data changes (data drift) or the real relationship changes (concept drift).'],
        ['Batch vs real-time inference?', 'Batch scores many records on a schedule (nightly churn scores). Real-time scores each request instantly via an API (fraud check at payment).'],
      ],
      videos: [cx('model deployment MLOps')],
    },
    {
      slug: 'ml-case-study', track: 'Evaluation & Deployment', level: 'Advanced', mins: 9, title: 'How to answer an ML case-study question',
      summary: 'A framework for “design a spam / fraud / churn model”',
      oneLine: 'For any “build an ML system for X” question, walk through problem → data → features → model → metric → deployment, out loud.',
      why: 'Product companies often replace theory with one open case study.',
      steps: [
        ['Clarify', 'What decision will the model drive? Real-time or batch? What does success look like?'],
        ['Data and labels', 'Where do labels come from? How much data? Any imbalance or delay in labels?'],
        ['Features', 'List 5–10 concrete features (e.g. transaction amount vs user’s average).'],
        ['Model', 'Start with a baseline (logistic regression), then gradient boosting; mention why.'],
        ['Metric and threshold', 'Pick by business cost (recall for fraud), plus how to set the threshold.'],
        ['Deploy and monitor', 'Latency, retraining, drift, feedback loops, fairness.'],
      ],
      analogy: 'Like explaining a recipe: what dish, what ingredients, how you cook, how you taste, how you serve.',
      hinglish: 'Case study mein seedha model mat bolo — pehle problem, data, features, phir model, metric aur deploy — step by step bolo.',
      code: null,
      points: ['Think out loud', 'Always give a baseline', 'Tie metric choice to business cost'],
      mistakes: ['Jumping straight to “I’ll use a neural network”'],
      say: '“For a fraud model I’d clarify it’s a real-time decision, get labels from chargebacks, handle heavy imbalance, build features like amount versus the user’s history and device changes, start with logistic regression then XGBoost, optimise recall at an acceptable precision, and deploy behind a low-latency API with drift monitoring.”',
      qa: [
        ['How would you design a churn prediction model?', 'Define churn, build labels from history, create usage/payment/support features, use gradient boosting with time-based validation, optimise recall/PR-AUC, and score customers weekly so the retention team can act.'],
      ],
      videos: [V.campusMl],
    },
  ],
};
