// Machine Learning OA question bank. Validate with: npm run oa:validate
// Output questions use only the Python standard library and were checked by running them on Python 3.12.
export default [
  // ------------------------------------------------------------------ Test 1
  {
    number: 1, title: 'ML Basics', level: 'Beginner', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'ml-t1-q01', type: 'single',
        prompt: 'Which statement best describes machine learning?',
        options: [
          'A programmer writes every if-else rule by hand for each case',
          'The computer learns patterns from example data and uses them to make predictions on new data',
          'A database that stores the predictions people make',
          'Any program that draws charts from statistics',
        ],
        correct: [1],
        explanation: 'In normal programming you write the rules. In machine learning you give examples (often with answers) and the computer finds the rules itself, then uses them on new inputs.',
        topicTag: 'ML basics', topicSlug: 'ml-what-is-ml', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q02', type: 'single',
        prompt: 'You want to predict the selling price of a house from its size and location. What kind of problem is this?',
        options: ['Classification', 'Clustering', 'Regression', 'Reinforcement learning'],
        correct: [2],
        explanation: 'The output is a continuous number (a price), so it is a supervised regression problem. Classification would predict a category, like "expensive" or "cheap".',
        topicTag: 'ML basics', topicSlug: 'ml-types', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q03', type: 'single',
        prompt: 'A shop wants to group its customers by buying behaviour. There are no labels saying which group anyone belongs to. Which type of learning is this?',
        options: ['Unsupervised learning', 'Supervised learning', 'Reinforcement learning', 'Online learning'],
        correct: [0],
        explanation: 'With no labels, the model has to find structure on its own, for example with K-Means clustering. That is unsupervised learning.',
        topicTag: 'ML basics', topicSlug: 'ml-types', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q04', type: 'single',
        prompt: 'Why do we keep a separate test set that the model never trains on?',
        options: [
          'To give the model more data to learn from',
          'To make training run faster',
          'To try many hyperparameter settings on it until the score is the best',
          'To get an honest final score on data the model has never seen',
        ],
        correct: [3],
        explanation: 'The test set acts like the final exam. If the model (or you, while tuning) has already seen it, the score no longer tells you how the model will do on new data.',
        topicTag: 'Model validation', topicSlug: 'ml-train-test-split', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q05', type: 'single',
        prompt: 'A model scores 99% accuracy on the training data but only 70% on the validation data. What is most likely happening?',
        options: [
          'Overfitting: it memorised the training data, including its noise',
          'Underfitting: the model is too simple',
          'The model has high bias and low variance',
          'Nothing is wrong; a gap like this is normal and healthy',
        ],
        correct: [0],
        explanation: 'A big gap between training and validation scores is the classic sign of overfitting (high variance). An underfit model would score badly on both.',
        topicTag: 'Bias & variance', topicSlug: 'ml-bias-variance', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q06', type: 'single',
        prompt: 'For which column is one-hot encoding a better choice than giving each value a number like 0, 1, 2?',
        options: [
          'T-shirt size (S, M, L)',
          'Education level (school, graduate, postgraduate)',
          'City name (Delhi, Mumbai, Pune)',
          'Customer rating (1 to 5 stars)',
        ],
        correct: [2],
        explanation: 'City names have no natural order. Numbering them would make the model think Pune is "bigger" than Delhi. Sizes, education levels and ratings do have an order, so ordinal numbers make sense there.',
        topicTag: 'Data preparation', topicSlug: 'ml-encoding', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q07', type: 'single',
        prompt: 'In a confusion matrix for a disease test, what is a false negative?',
        options: [
          'The model said "disease" and the patient had the disease',
          'The model said "no disease" but the patient actually had the disease',
          'The model said "disease" but the patient was healthy',
          'The model said "no disease" and the patient was healthy',
        ],
        correct: [1],
        explanation: '"Negative" is what the model predicted, and "false" means that prediction was wrong. So a false negative is a real positive case that the model missed.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q08', type: 'single',
        prompt: 'What is logistic regression mainly used for?',
        options: [
          'Predicting a continuous number like salary',
          'Grouping unlabelled data into clusters',
          'Reducing the number of features',
          'Classification: it predicts the probability of a class, like spam or not spam',
        ],
        correct: [3],
        explanation: 'Despite the name, logistic regression is a classifier. It passes a linear score through the sigmoid to get a probability between 0 and 1, then uses a cut-off to pick the class.',
        topicTag: 'Classification', topicSlug: 'ml-logistic-regression', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q09', type: 'single',
        prompt: 'Which of these models does NOT need feature scaling to work well?',
        options: ['Decision tree', 'K-Nearest Neighbours', 'Support Vector Machine', 'K-Means clustering'],
        correct: [0],
        explanation: 'A decision tree splits one feature at a time using thresholds, so the scale of a feature does not matter. KNN, SVM and K-Means use distances, so a large-valued feature would dominate.',
        topicTag: 'Data preparation', topicSlug: 'ml-scaling', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q10', type: 'multi',
        prompt: 'Which of these are supervised learning tasks? (Select all that apply.)',
        options: [
          'Predicting whether a loan will default, using past loans labelled default / no default',
          'Grouping news articles into topics when no topics are given',
          "Predicting tomorrow's temperature from past weather records",
          'Reducing 50 features to 5 with PCA',
        ],
        correct: [0, 2],
        explanation: 'Supervised learning needs labelled answers: loan default (classification) and temperature (regression) both have them. Topic grouping and PCA work without labels, so they are unsupervised.',
        topicTag: 'ML basics', topicSlug: 'ml-types', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q11', type: 'multi',
        prompt: 'Which of these are sensible ways to handle missing values? (Select all that apply.)',
        options: [
          'Replace every missing value with a huge number like 99999',
          'Drop the rows if only a very small number of them have missing values',
          'Fill missing numbers with the median of the training data',
          'Fill a missing category with the most frequent value or with "Unknown"',
        ],
        correct: [1, 2, 3],
        explanation: 'Dropping a few rows, median filling and most-frequent or "Unknown" filling are all standard. A made-up number like 99999 creates fake outliers and confuses the model.',
        topicTag: 'Data preparation', topicSlug: 'ml-missing-values', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q12', type: 'multi',
        prompt: 'Which of these can help reduce overfitting? (Select all that apply.)',
        options: [
          'Making the model much more complex',
          'Collecting more training data',
          'Adding the test set into the training data',
          'Adding L1 or L2 regularisation',
        ],
        correct: [1, 3],
        explanation: 'More data and regularisation both make it harder for the model to memorise noise. A more complex model usually overfits more, and training on the test set only hides the problem.',
        topicTag: 'Bias & variance', topicSlug: 'ml-bias-variance', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q13', type: 'output',
        prompt: 'What does this code print?',
        code: `y_true = [1, 0, 1, 1, 0, 1, 0, 0]
y_pred = [1, 0, 0, 1, 0, 1, 1, 0]
correct = sum(1 for t, p in zip(y_true, y_pred) if t == p)
print(correct / len(y_true))`,
        lang: 'python',
        options: ['0.25', '6', '0.75', '0'],
        correct: [2],
        explanation: 'Six of the eight predictions match the true labels, so accuracy is 6 / 8 = 0.75. The / operator in Python 3 always gives a float; 0 would need integer division (//).',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q14', type: 'output',
        prompt: 'What does this code print?',
        code: `cities = ["Delhi", "Pune", "Delhi", "Mumbai"]
categories = sorted(set(cities))
encoded = [[1 if c == cat else 0 for cat in categories] for c in cities]
print(categories, encoded[1])`,
        lang: 'python',
        options: [
          "['Delhi', 'Pune', 'Mumbai'] [0, 1, 0]",
          "['Delhi', 'Mumbai', 'Pune'] [0, 0, 1]",
          "['Delhi', 'Mumbai', 'Pune'] [0, 1, 0]",
          "['Delhi', 'Pune', 'Delhi', 'Mumbai'] [0, 1, 0, 0]",
        ],
        correct: [1],
        explanation: 'set() removes duplicates and sorted() puts the cities in alphabetical order: Delhi, Mumbai, Pune. Row 1 is "Pune", so only the third column is 1, giving [0, 0, 1]. This is one-hot encoding.',
        topicTag: 'Data preparation', topicSlug: 'ml-encoding', difficulty: 'easy',
      },
      {
        id: 'ml-t1-q15', type: 'output',
        prompt: 'What does this code print?',
        code: `actual = [3, 5, 2, 8]
predicted = [2, 5, 4, 7]
errors = [a - p for a, p in zip(actual, predicted)]
mae = sum(abs(e) for e in errors) / len(errors)
print(mae)`,
        lang: 'python',
        options: ['0.0', '1.5', '4', '1.0'],
        correct: [3],
        explanation: 'The errors are 1, 0, -2 and 1. Their absolute values add up to 4, and 4 / 4 = 1.0, which is the mean absolute error. Without abs() they would cancel out to 0.0, and 1.5 is the MSE.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-regression-metrics', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 2
  {
    number: 2, title: 'Data, Metrics and Core Models', level: 'Beginner–Intermediate', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'ml-t2-q01', type: 'single',
        prompt: 'You fit a StandardScaler on the whole dataset and only then split it into train and test sets. What is the problem?',
        options: [
          'Nothing; scaling before splitting is the recommended order',
          'Mean and standard deviation from the test rows leak into training, so the test score is too optimistic',
          'The model will underfit because the data was scaled',
          'StandardScaler cannot be applied to test data at all',
        ],
        correct: [1],
        explanation: 'This is data leakage: the scaler has seen the test rows. Split first, fit the scaler on the training data only, then use it to transform both sets.',
        topicTag: 'Model validation', topicSlug: 'ml-train-test-split', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q02', type: 'single',
        prompt: 'Only 1% of transactions in a dataset are fraud. A model always predicts "not fraud". Which statement is true?',
        options: [
          'Its accuracy is about 1%',
          'Its recall for fraud is 100%',
          'Its accuracy is about 99%, but its recall for fraud is 0',
          'It is a good model because its accuracy is high',
        ],
        correct: [2],
        explanation: 'It is right on the 99% normal rows, so accuracy looks great, but it catches zero fraud cases. That is why accuracy is misleading on imbalanced data and recall, precision or F1 are used instead.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-imbalanced', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q03', type: 'single',
        prompt: 'What usually happens when you use K = 1 in K-Nearest Neighbours?',
        options: [
          'It follows single noisy points closely, so it tends to overfit',
          'The boundary becomes very smooth, so it tends to underfit',
          'It always predicts the majority class of the whole training set',
          'Training takes much longer than with K = 15',
        ],
        correct: [0],
        explanation: 'With K = 1 one mislabelled neighbour decides the answer, so the model reacts to noise (high variance). A large K smooths things out and can underfit.',
        topicTag: 'Classification', topicSlug: 'ml-knn', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q04', type: 'single',
        prompt: 'Linear regression picks the "best" line as the one that minimises what?',
        options: [
          'The number of points lying exactly on the line',
          'The R² value',
          'The size of the slope',
          'The mean squared error between the predictions and the actual values',
        ],
        correct: [3],
        explanation: 'Ordinary linear regression chooses the weights that make the average squared error as small as possible. R² is something you report afterwards, and we want it high, not low.',
        topicTag: 'Regression', topicSlug: 'ml-linear-regression', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q05', type: 'single',
        prompt: 'A classification decision tree chooses each split by looking at which measure?',
        options: [
          'Euclidean distance between points',
          'Cosine similarity',
          'Gini impurity or entropy (information gain)',
          'The learning rate',
        ],
        correct: [2],
        explanation: 'The tree tries candidate splits and keeps the one that makes the child nodes most pure, measured with Gini impurity or entropy. Regression trees use MSE instead.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-decision-tree', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q06', type: 'single',
        prompt: 'In K-Means, after every point has been assigned to its nearest centre, what is the next step?',
        options: [
          'The point farthest from all centres becomes a new centre',
          'Each centre moves to the mean (average) of the points assigned to it',
          'K is increased by 1',
          'The two closest clusters are merged into one',
        ],
        correct: [1],
        explanation: 'K-Means repeats two steps: assign points to the nearest centre, then move each centre to the average of its points. It stops when the centres no longer move.',
        topicTag: 'Clustering', topicSlug: 'ml-kmeans', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q07', type: 'single',
        prompt: 'Which of these is a hyperparameter rather than a parameter learned from the data?',
        options: [
          'The weights learned by linear regression',
          'The intercept (bias) of linear regression',
          'The split thresholds a tree picks during training',
          'The max_depth you set for a decision tree',
        ],
        correct: [3],
        explanation: 'Hyperparameters are chosen before training, like max_depth, learning rate or K in KNN. Weights, intercepts and split thresholds are learned by the model from the data.',
        topicTag: 'Model validation', topicSlug: 'ml-cross-validation', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q08', type: 'single',
        prompt: 'How does the IQR rule decide that a value is an outlier?',
        options: [
          'It is any value above the mean',
          'It is below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR',
          'It is in the top 10% of values',
          'It is a value that appears only once in the column',
        ],
        correct: [1],
        explanation: 'IQR = Q3 − Q1. Values more than 1.5 × IQR below Q1 or above Q3 are flagged. You then decide whether to fix, cap or keep them.',
        topicTag: 'Data preparation', topicSlug: 'ml-outliers', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q09', type: 'single',
        prompt: 'Why does a random forest usually do better on new data than a single decision tree?',
        options: [
          'It trains one very deep tree on all of the data',
          'It needs feature scaling, which makes it more accurate',
          'It combines many different trees by voting or averaging, which reduces variance',
          'It always produces one easy-to-read flowchart',
        ],
        correct: [2],
        explanation: 'Each tree sees a different random sample of rows and features, so their mistakes differ. Voting or averaging cancels many of those mistakes out, which reduces overfitting.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-random-forest', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q10', type: 'multi',
        prompt: 'Which statements about train, validation and test sets are true? (Select all that apply.)',
        options: [
          'The validation set is used to compare models and tune hyperparameters',
          'The test set should be used only once, at the very end',
          'For time-series data, a random shuffled split is the best choice',
          'You should fit the scaler on the full dataset before splitting',
        ],
        correct: [0, 1],
        explanation: 'Tune on validation and report once on test. Time-series data must be split by time so the future never leaks into training, and preprocessing is fitted on the training set only.',
        topicTag: 'Model validation', topicSlug: 'ml-train-test-split', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q11', type: 'multi',
        prompt: 'For which of these problems is high recall usually more important than high precision? (Select all that apply.)',
        options: [
          'A spam filter that hides emails in a spam folder',
          'A cancer screening test',
          'Choosing one "movie of the day" to show on a home page',
          'Flagging card transactions for a fraud team to review',
        ],
        correct: [1, 3],
        explanation: 'Missing a cancer case or a fraud is very costly, so you want to catch as many positives as possible (recall). For spam and the movie pick, a false alarm is the bigger problem, so precision matters more.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q12', type: 'multi',
        prompt: 'Which of these are assumptions of linear regression? (Select all that apply.)',
        options: [
          'The target must be either 0 or 1',
          'The relationship between the features and the target is roughly linear',
          'Every feature must be one-hot encoded',
          'The errors have roughly constant variance (homoscedasticity)',
        ],
        correct: [1, 3],
        explanation: 'Linear regression assumes a straight-line relationship, independent errors with constant variance, and low multicollinearity. A 0/1 target is a classification problem, and one-hot encoding is only for categorical columns.',
        topicTag: 'Regression', topicSlug: 'ml-linear-regression', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q13', type: 'output',
        prompt: 'What does this code print?',
        code: `y_true = [1, 1, 1, 0, 0, 1, 0, 0]
y_pred = [1, 0, 1, 1, 0, 1, 0, 1]
tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
print(tp / (tp + fp), tp / (tp + fn))`,
        lang: 'python',
        options: ['0.75 0.6', '0.6 0.75', '0.6 0.6', '0.5 0.75'],
        correct: [1],
        explanation: 'TP = 3, FP = 2 and FN = 1. Precision = 3 / (3 + 2) = 0.6 and recall = 3 / (3 + 1) = 0.75. The first option swaps the two.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'medium',
      },
      {
        id: 'ml-t2-q14', type: 'output',
        prompt: 'What does this code print?',
        code: `ages = [20, 30, 40, 60]
lo, hi = min(ages), max(ages)
scaled = [(a - lo) / (hi - lo) for a in ages]
print(scaled)`,
        lang: 'python',
        options: ['[0.33, 0.5, 0.67, 1.0]', '[0, 0, 0, 1]', '[0.0, 0.25, 0.5, 1.0]', '[0.0, 0.33, 0.67, 1.0]'],
        correct: [2],
        explanation: 'Min-max scaling computes (x − min) / (max − min) with min 20 and range 40: 0/40, 10/40, 20/40 and 40/40. The / operator gives floats, so you get [0.0, 0.25, 0.5, 1.0].',
        topicTag: 'Data preparation', topicSlug: 'ml-scaling', difficulty: 'easy',
      },
      {
        id: 'ml-t2-q15', type: 'output',
        prompt: 'What does this code print?',
        code: `data = list(range(10))
split = int(len(data) * 0.8)
train, test = data[:split], data[split:]
print(len(train), test)`,
        lang: 'python',
        options: ['8 [8, 9]', '8 [9]', '8 [7, 8, 9]', '2 [8, 9]'],
        correct: [0],
        explanation: 'split is int(10 × 0.8) = 8. data[:8] holds the first 8 items (0 to 7) and data[8:] holds the rest, [8, 9]. Slicing never repeats or drops a row between the two parts.',
        topicTag: 'Model validation', topicSlug: 'ml-train-test-split', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 3
  {
    number: 3, title: 'Intermediate ML', level: 'Intermediate', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'ml-t3-q01', type: 'single',
        prompt: 'Which regularisation can push some weights to exactly zero, so it also acts as feature selection?',
        options: ['Ridge (L2)', 'Lasso (L1)', 'Min-max scaling', 'Bagging'],
        correct: [1],
        explanation: 'Lasso adds the sum of absolute weights to the loss, which can drive unhelpful weights all the way to 0. Ridge adds squared weights and only shrinks them towards 0.',
        topicTag: 'Regression', topicSlug: 'ml-regularization', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q02', type: 'single',
        prompt: 'During gradient descent the learning rate is set far too high. What is the most likely result?',
        options: [
          'The loss jumps around or even blows up instead of going down',
          'Training is very slow but very stable',
          'The model always underfits but the loss falls smoothly',
          'Gradient descent reaches the minimum in exactly one step',
        ],
        correct: [0],
        explanation: 'A huge step overshoots the bottom of the valley, so the loss bounces or diverges. A learning rate that is too low gives the slow-but-steady behaviour instead.',
        topicTag: 'Optimisation', topicSlug: 'ml-gradient-descent', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q03', type: 'single',
        prompt: 'Which version of gradient descent updates the weights using a small group of rows at a time, and is the standard choice in deep learning?',
        options: [
          'Batch gradient descent (all rows per update)',
          'Stochastic gradient descent (one row per update)',
          'Mini-batch gradient descent',
          'The normal equation',
        ],
        correct: [2],
        explanation: 'Mini-batch gradient descent uses batches of, say, 32 or 64 rows. It is less noisy than one-row SGD and much faster than using the full dataset for every step, and it fits GPUs well.',
        topicTag: 'Optimisation', topicSlug: 'ml-gradient-descent', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q04', type: 'single',
        prompt: 'In 5-fold cross-validation, how is the model trained and tested?',
        options: [
          'Once, on 80% of the data, then tested on the other 20%',
          '5 times, each time trained on just 1 fold and tested on the other 4',
          '25 times, once for every pair of folds',
          '5 times, each time trained on 4 folds and tested on the remaining fold, then the scores are averaged',
        ],
        correct: [3],
        explanation: 'Each fold takes one turn as the test fold while the other four are used for training. Averaging the five scores gives a more reliable estimate than one split.',
        topicTag: 'Model validation', topicSlug: 'ml-cross-validation', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q05', type: 'single',
        prompt: 'What is the "naive" assumption in Naive Bayes?',
        options: [
          'All classes are equally likely',
          'The data follows a normal distribution',
          'The features are independent of each other given the class',
          'The model has no parameters to learn',
        ],
        correct: [2],
        explanation: 'Naive Bayes assumes that, once you know the class, each feature (for example each word) is independent, so their probabilities can simply be multiplied. This is rarely true, yet it still works well for text.',
        topicTag: 'Classification', topicSlug: 'ml-naive-bayes', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q06', type: 'single',
        prompt: 'In a Support Vector Machine, what are support vectors?',
        options: [
          'Every point in the training set',
          'The training points closest to the decision boundary, which decide where it goes',
          'The centres of each class',
          'The rows that have missing values',
        ],
        correct: [1],
        explanation: 'SVM looks for the widest margin between classes. Only the points sitting on or inside that margin affect the boundary, and those are the support vectors.',
        topicTag: 'Classification', topicSlug: 'ml-svm', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q07', type: 'single',
        prompt: 'What is the main difference between bagging and boosting?',
        options: [
          'Bagging trains models one after another; boosting trains them all in parallel',
          'They are the same method with different names',
          'Boosting can only use linear models, while bagging uses trees',
          'Bagging trains independent models on bootstrap samples; boosting trains models one after another, each fixing the earlier mistakes',
        ],
        correct: [3],
        explanation: 'Random forest is the classic bagging method: many trees trained separately and then averaged. Boosting methods like AdaBoost and XGBoost build trees in sequence, each focusing on what the previous ones got wrong.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-boosting', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q08', type: 'single',
        prompt: 'In PCA, what does the first principal component (PC1) represent?',
        options: [
          'The direction in the data along which the values vary the most',
          'The original feature with the largest numbers',
          'The feature most correlated with the target',
          'The first column of the dataset',
        ],
        correct: [0],
        explanation: 'PCA finds new axes ordered by how much variance they capture. PC1 is the single direction with the most spread; PC2 is at a right angle to it with the next most spread.',
        topicTag: 'Dimensionality reduction', topicSlug: 'ml-pca', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q09', type: 'single',
        prompt: 'Your clusters have odd, curved shapes, you do not know how many clusters there are, and you want lonely points marked as outliers. Which algorithm fits best?',
        options: ['K-Means with K = 3', 'PCA', 'DBSCAN', 'Logistic regression'],
        correct: [2],
        explanation: 'DBSCAN finds dense regions of any shape, does not need K, and labels points in sparse areas as noise (-1). K-Means needs K and assumes round clusters.',
        topicTag: 'Clustering', topicSlug: 'ml-hierarchical-dbscan', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q10', type: 'single',
        prompt: 'A regression model gets R² = −0.2 on the test set. What does this mean?',
        options: [
          'There is a bug, because R² can never be negative',
          'The model does worse than simply predicting the average of the target',
          'The model explains 20% of the variance',
          'The model is overfitting by exactly 20%',
        ],
        correct: [1],
        explanation: 'R² compares the model with always predicting the mean. On unseen data a bad model can have larger errors than that, which makes R² negative.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-regression-metrics', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q11', type: 'single',
        prompt: 'When should oversampling such as SMOTE be applied?',
        options: [
          'On the full dataset, before splitting',
          'On the test set only, so it matches the training set',
          "On the model's predictions after training",
          'On the training data only, after the split',
        ],
        correct: [3],
        explanation: 'If you oversample before splitting, synthetic copies of the same rows can end up in both train and test, which inflates the score. The test set must stay like real data.',
        topicTag: 'Data preparation', topicSlug: 'ml-imbalanced', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q12', type: 'single',
        prompt: 'Why is logistic regression trained with log loss (cross-entropy) instead of mean squared error?',
        options: [
          'With the sigmoid, MSE gives a non-convex loss, while log loss is convex and punishes confident wrong answers strongly',
          'MSE cannot be calculated when labels are 0 and 1',
          'Log loss makes the model predict whole numbers',
          'Log loss removes the need for a threshold',
        ],
        correct: [0],
        explanation: 'MSE combined with the sigmoid creates a bumpy loss with many local minima. Log loss is convex, so gradient descent can find the single best answer, and it heavily penalises being confidently wrong.',
        topicTag: 'Classification', topicSlug: 'ml-logistic-regression', difficulty: 'hard',
      },
      {
        id: 'ml-t3-q13', type: 'multi',
        prompt: 'Which of these are valid ways to choose K in K-Means? (Select all that apply.)',
        options: [
          'Plot inertia against K and look for the "elbow"',
          'Compare silhouette scores for different K values',
          'Pick the K with the lowest inertia, which is simply the largest K you tried',
          'Use business sense: how many customer segments can the team actually act on',
        ],
        correct: [0, 1, 3],
        explanation: 'The elbow method, silhouette score and business needs are all used. Inertia always falls as K grows (it is 0 when every point is its own cluster), so "lowest inertia" is not a useful rule.',
        topicTag: 'Clustering', topicSlug: 'ml-kmeans', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q14', type: 'multi',
        prompt: 'Which statements about random forests are true? (Select all that apply.)',
        options: [
          "Trees are trained one after another, each fixing the previous tree's errors",
          'Each tree is trained on a bootstrap sample of the rows (sampled with replacement)',
          'At each split, a tree looks at only a random subset of the features',
          'Out-of-bag rows can give a free validation score',
        ],
        correct: [1, 2, 3],
        explanation: 'Bootstrap rows and random feature subsets make the trees different from each other, and rows a tree never saw (out-of-bag) can score it honestly. Training in sequence to fix errors is boosting, not random forest.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-random-forest', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q15', type: 'multi',
        prompt: 'Which of these are examples of data leakage? (Select all that apply.)',
        options: [
          'Using a "refund_issued" column to predict whether a transaction is fraud',
          'Filling missing values with a mean computed on the whole dataset before splitting',
          'Fitting a scaler on the training set and then applying it to the test set',
          'Randomly shuffling time-series data so that future rows end up in training',
        ],
        correct: [0, 1, 3],
        explanation: 'A refund is only known after the fraud happens, a whole-dataset mean includes test rows, and shuffling time series lets the model see the future. Fitting on train and applying to test is the correct way.',
        topicTag: 'Model validation', topicSlug: 'ml-train-test-split', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q16', type: 'multi',
        prompt: 'Which statements about feature engineering and feature selection are true? (Select all that apply.)',
        options: [
          'Adding more and more features always improves a model',
          'Lasso and tree-based feature importance are embedded selection methods',
          'Recursive feature elimination (RFE) is a wrapper method',
          'Building a feature from the target column is a safe way to boost accuracy',
        ],
        correct: [1, 2],
        explanation: 'Embedded methods select features while the model trains, and wrapper methods like RFE try feature subsets with a model. Too many features can cause overfitting, and features built from the target are leakage.',
        topicTag: 'Data preparation', topicSlug: 'ml-feature-engineering', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q17', type: 'output',
        prompt: 'What does this code print? (One step of gradient descent for y = w·x with MSE loss.)',
        code: `x = [1, 2, 3]
y = [2, 4, 6]
w, lr = 0.0, 0.1
n = len(x)
grad = (-2 / n) * sum(xi * (yi - w * xi) for xi, yi in zip(x, y))
w = w - lr * grad
print(round(w, 2))`,
        lang: 'python',
        options: ['-1.87', '1.87', '0.93', '2.0'],
        correct: [1],
        explanation: 'With w = 0 the sum is 1·2 + 2·4 + 3·6 = 28, so grad = (−2/3) × 28 ≈ −18.67. Stepping against the gradient gives w = 0 − 0.1 × (−18.67) ≈ 1.87. It moves towards the true value 2 but does not reach it in one step.',
        topicTag: 'Optimisation', topicSlug: 'ml-gradient-descent', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q18', type: 'output',
        prompt: 'What does this code print?',
        code: `import math
from collections import Counter
train = [((1, 1), "A"), ((1, 2), "A"), ((2, 1), "A"), ((4, 4), "B"), ((6, 6), "B")]

def knn(q, k):
    near = sorted(train, key=lambda t: math.dist(q, t[0]))[:k]
    return Counter(label for _, label in near).most_common(1)[0][0]

print(knn((3, 3), 1), knn((3, 3), 3))`,
        lang: 'python',
        options: ['B A', 'A A', 'B B', 'A B'],
        correct: [0],
        explanation: 'The closest point to (3, 3) is (4, 4), which is B, so K = 1 gives B. The next two closest are (1, 2) and (2, 1), both A, so with K = 3 the vote is 2 A to 1 B and the answer is A.',
        topicTag: 'Classification', topicSlug: 'ml-knn', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q19', type: 'output',
        prompt: 'What does this code print?',
        code: `from collections import Counter
labels = ["yes", "yes", "yes", "no"]
counts = Counter(labels)
n = len(labels)
gini = 1 - sum((c / n) ** 2 for c in counts.values())
print(gini)`,
        lang: 'python',
        options: ['0.625', '0.75', '0.811', '0.375'],
        correct: [3],
        explanation: 'The class shares are 0.75 and 0.25. Gini = 1 − (0.75² + 0.25²) = 1 − (0.5625 + 0.0625) = 0.375. 0.625 is the sum of squares you subtract, and 0.811 would be the entropy.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-decision-tree', difficulty: 'medium',
      },
      {
        id: 'ml-t3-q20', type: 'output',
        prompt: 'What does this code print? (Each pair is (actual, predicted).)',
        code: `from collections import Counter
y_true = [1, 0, 1, 1, 0, 0, 1, 0]
y_pred = [1, 1, 0, 1, 0, 0, 0, 0]
cm = Counter(zip(y_true, y_pred))
print(cm[(1, 0)], cm[(0, 1)])`,
        lang: 'python',
        options: ['1 2', '2 3', '2 1', '3 1'],
        correct: [2],
        explanation: '(1, 0) means actual 1 but predicted 0, a false negative, which happens twice. (0, 1) is a false positive, which happens once. So it prints 2 1.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 4
  {
    number: 4, title: 'Advanced ML', level: 'Advanced', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'ml-t4-q01', type: 'single',
        prompt: 'In gradient boosting, what is each new tree trained to predict?',
        options: [
          'The original labels again, using a new random sample of rows',
          'A random subset of the features only',
          'The predictions of a separate random forest',
          'The remaining errors (residuals, or negative gradients) of the ensemble built so far',
        ],
        correct: [3],
        explanation: 'Gradient boosting adds trees one by one, and each tree learns to correct what the current ensemble still gets wrong. The final prediction is the sum of all trees, each scaled by the learning rate.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-boosting', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q02', type: 'single',
        prompt: 'Bagging mainly reduces ____, while boosting mainly reduces ____.',
        options: ['bias; variance', 'variance; bias', 'variance; variance', 'bias; bias'],
        correct: [1],
        explanation: 'Averaging many independent, high-variance trees (bagging) smooths out their noise. Boosting starts with weak, high-bias learners and keeps adding models to fix the remaining errors, which lowers bias.',
        topicTag: 'Bias & variance', topicSlug: 'ml-boosting', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q03', type: 'single',
        prompt: 'In a soft-margin SVM, what happens when you make C very small?',
        options: [
          'It tries to classify every training point correctly using a narrow margin',
          'It automatically switches to a linear kernel',
          'It allows more margin violations, giving a wider and more forgiving margin',
          'It removes all the support vectors',
        ],
        correct: [2],
        explanation: 'C is the penalty for points that break the margin. A small C makes those mistakes cheap, so the SVM prefers a wide margin (more regularisation). A large C tries hard to fit every point and can overfit.',
        topicTag: 'Classification', topicSlug: 'ml-svm', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q04', type: 'single',
        prompt: "A fraud model's input distributions look the same as last year, but fraudsters have changed tactics, so the same feature values now mean something different. What is this called?",
        options: ['Data drift', 'Underfitting', 'Data leakage', 'Concept drift'],
        correct: [3],
        explanation: 'Concept drift is when the relationship between inputs and the target changes. Data drift is when the input distribution itself changes. Both need monitoring and usually retraining.',
        topicTag: 'MLOps', topicSlug: 'ml-deployment', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q05', type: 'single',
        prompt: 'Positives are only 0.1% of a dataset. Which metric is usually most informative for comparing models?',
        options: ['Accuracy', 'ROC-AUC', 'PR-AUC (area under the precision–recall curve)', 'R²'],
        correct: [2],
        explanation: 'With very rare positives, ROC-AUC can look high because there are so many easy negatives. PR-AUC focuses on how well the rare positive class is found and how precise those alerts are.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q06', type: 'single',
        prompt: 'You lower the decision threshold of a logistic regression model from 0.5 to 0.3. What usually happens?',
        options: [
          'Recall goes up and precision goes down',
          'Precision goes up and recall goes down',
          'Both precision and recall go up',
          'Nothing changes, because the threshold does not affect predictions',
        ],
        correct: [0],
        explanation: 'More rows now pass the cut-off and are predicted positive. You catch more real positives (higher recall) but also raise more false alarms (lower precision).',
        topicTag: 'Classification', topicSlug: 'ml-logistic-regression', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q07', type: 'single',
        prompt: 'What is the curse of dimensionality?',
        options: [
          'More features always make distance-based models more accurate',
          'As the number of features grows, data becomes sparse and distances become less meaningful, so models need much more data',
          'It is a problem that only affects decision trees',
          'It is solved by adding even more features',
        ],
        correct: [1],
        explanation: 'In very high dimensions every point is far from every other point, so "nearest" means little and models overfit easily. Feature selection and PCA are common fixes.',
        topicTag: 'Dimensionality reduction', topicSlug: 'ml-feature-engineering', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q08', type: 'single',
        prompt: 'In a linear regression, two features are almost perfectly correlated with each other. What is the main problem?',
        options: [
          'The model can no longer make any predictions',
          'R² will always be 0',
          'The weights become unstable and hard to interpret',
          'Gradient descent can no longer be used',
        ],
        correct: [2],
        explanation: 'This is multicollinearity: the model cannot tell which of the two features deserves the credit, so their weights swing wildly between fits. Drop or combine one of them, or use Ridge.',
        topicTag: 'Regression', topicSlug: 'ml-linear-regression', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q09', type: 'single',
        prompt: 'A team tries 200 hyperparameter settings, picks the one with the best test-set score, and reports that score as the final result. What is wrong?',
        options: [
          'Nothing; this is the standard method',
          'They should have tried fewer settings',
          'The test set was used for tuning, so the reported score is too optimistic; they should tune with validation or cross-validation',
          'Test sets can only be used for regression problems',
        ],
        correct: [2],
        explanation: 'Picking the best of 200 test scores fits the settings to the test set itself. Tune on validation data or with cross-validation, and keep the test set untouched for one final check.',
        topicTag: 'Model validation', topicSlug: 'ml-cross-validation', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q10', type: 'single',
        prompt: 'You need to tune 6 hyperparameters that each have many possible values, and you have limited compute. Which search is usually the better first choice?',
        options: [
          'Random search, sampling combinations from the search space',
          'Grid search over every combination',
          'Tuning directly on the test set',
          'Changing one value by hand each week',
        ],
        correct: [0],
        explanation: 'A full grid grows very fast with 6 hyperparameters. Random search tries many different values for each one with the same budget and usually finds good settings much sooner.',
        topicTag: 'Model validation', topicSlug: 'ml-cross-validation', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q11', type: 'single',
        prompt: 'You run PCA on unscaled data where salary is in rupees (values like 800000) and age is in years (values like 30). What will most likely happen?',
        options: [
          'PCA scales the features automatically, so nothing changes',
          'PCA ignores the column with the largest values',
          'PCA raises an error because the units differ',
          'PC1 will mostly follow salary, just because its numbers have a much larger variance',
        ],
        correct: [3],
        explanation: 'PCA looks for the direction of largest variance, and salary has a huge variance only because of its units. Standardise the features first so each one gets a fair chance.',
        topicTag: 'Dimensionality reduction', topicSlug: 'ml-pca', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q12', type: 'single',
        prompt: 'In a neural network, what does dropout do during training?',
        options: [
          'It lowers the learning rate after every epoch',
          'It randomly switches off some neurons at each training step, so the network cannot rely on any single neuron',
          'It deletes rows that have missing values',
          'It permanently removes layers with small weights',
        ],
        correct: [1],
        explanation: 'Dropout is a regularisation technique for neural networks. Because random neurons are missing at each step, the network learns more robust patterns and overfits less. All neurons are used at prediction time.',
        topicTag: 'Neural networks', topicSlug: 'ml-bias-variance', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q13', type: 'multi',
        prompt: 'Which statements about XGBoost and LightGBM are true? (Select all that apply.)',
        options: [
          'They can handle missing values on their own',
          'They support early stopping using a validation set',
          'They need every feature scaled to the 0–1 range to work',
          'A lower learning rate usually needs more trees to reach the same performance',
        ],
        correct: [0, 1, 3],
        explanation: 'Both libraries handle missing values natively and can stop adding trees when the validation score stops improving. Smaller learning rates mean smaller steps, so more trees are needed. Like all tree models, they do not need scaling.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-boosting', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q14', type: 'multi',
        prompt: 'Which of these should you monitor for a model running in production? (Select all that apply.)',
        options: [
          'The number of lines of code in the training notebook',
          'Latency and error rates of the prediction API',
          'How the incoming feature values compare with the training data',
          'Live model performance once the true labels arrive',
        ],
        correct: [1, 2, 3],
        explanation: 'You watch the service (latency, errors), the inputs (data drift) and the real-world quality (performance on new labels). Notebook length tells you nothing about how the model behaves.',
        topicTag: 'MLOps', topicSlug: 'ml-deployment', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q15', type: 'multi',
        prompt: 'Why is it a good idea to wrap preprocessing and the model in a scikit-learn Pipeline? (Select all that apply.)',
        options: [
          'It automatically picks the best algorithm for you',
          'During cross-validation, preprocessing is fit only on the training folds, which avoids leakage',
          'It removes the need for a test set',
          'Exactly the same preprocessing runs during training and in production',
        ],
        correct: [1, 3],
        explanation: 'A Pipeline fits every step inside each training fold and is saved as one object for deployment, so training and serving stay identical. It does not choose algorithms or replace proper evaluation.',
        topicTag: 'MLOps', topicSlug: 'ml-pipelines', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q16', type: 'multi',
        prompt: 'Which statements about bias and variance are true? (Select all that apply.)',
        options: [
          'Collecting more training data is the main fix for a high-bias model',
          'A very deep, unpruned decision tree usually has low bias and high variance',
          'A straight-line model fitted to a clearly curved relationship usually has high bias',
          'Regularisation adds a little bias in exchange for a larger drop in variance',
        ],
        correct: [1, 2, 3],
        explanation: 'Deep trees memorise (high variance) and straight lines on curves miss the pattern (high bias). Regularisation trades a bit of bias for lower variance. More data mainly helps high variance; a high-bias model needs a richer model or better features.',
        topicTag: 'Bias & variance', topicSlug: 'ml-bias-variance', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q17', type: 'output',
        prompt: 'What does this code print?',
        code: `import math
labels = ["spam"] * 2 + ["ham"] * 6
n = len(labels)
probs = [labels.count(c) / n for c in set(labels)]
entropy = -sum(p * math.log2(p) for p in probs)
print(round(entropy, 3))`,
        lang: 'python',
        options: ['0.811', '0.375', '1.0', '0.25'],
        correct: [0],
        explanation: 'The shares are 0.25 and 0.75. Entropy = −(0.25·log2 0.25 + 0.75·log2 0.75) = 0.5 + 0.311 ≈ 0.811. It would be 1.0 only for a 50/50 split, and 0.375 is the Gini impurity of this node.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-decision-tree', difficulty: 'hard',
      },
      {
        id: 'ml-t4-q18', type: 'output',
        prompt: 'What does this code print?',
        code: `y_true = [1, 1, 0, 0, 0, 0]
y_pred = [1, 1, 1, 1, 0, 0]
tp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))
precision = tp / sum(y_pred)
recall = tp / sum(y_true)
f1 = 2 * precision * recall / (precision + recall)
print(round(f1, 2))`,
        lang: 'python',
        options: ['0.75', '0.67', '0.5', '0.33'],
        correct: [1],
        explanation: 'TP = 2, so precision = 2 / 4 = 0.5 and recall = 2 / 2 = 1.0. F1 is the harmonic mean: 2 × 0.5 × 1.0 / 1.5 ≈ 0.67. The simple average would be 0.75, but the harmonic mean is pulled towards the weaker score.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-classification-metrics', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q19', type: 'output',
        prompt: 'What does this code print?',
        code: `import statistics
values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = statistics.mean(values)
std = statistics.pstdev(values)
print([(v - mean) / std for v in (2, 9)])`,
        lang: 'python',
        options: ['[-3, 4]', '[0.0, 1.0]', '[-1.5, 2.0]', '[-0.75, 1.0]'],
        correct: [2],
        explanation: 'The mean is 5 and the population standard deviation is 2.0. Standardising gives (2 − 5) / 2 = −1.5 and (9 − 5) / 2 = 2.0. [-3, 4] forgets to divide by the standard deviation, and [0.0, 1.0] is min-max scaling.',
        topicTag: 'Data preparation', topicSlug: 'ml-scaling', difficulty: 'medium',
      },
      {
        id: 'ml-t4-q20', type: 'output',
        prompt: 'What does this code print?',
        code: `actual = [3, 5, 7, 9]
pred = [4, 5, 6, 9]
mean = sum(actual) / len(actual)
ss_res = sum((a - p) ** 2 for a, p in zip(actual, pred))
ss_tot = sum((a - mean) ** 2 for a in actual)
print(round(1 - ss_res / ss_tot, 2))`,
        lang: 'python',
        options: ['0.1', '0.5', '-0.9', '0.9'],
        correct: [3],
        explanation: 'The squared errors add up to 1 + 0 + 1 + 0 = 2. Around the mean of 6 the total variation is 9 + 1 + 1 + 9 = 20. R² = 1 − 2/20 = 0.9, so the model explains 90% of the variation.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-regression-metrics', difficulty: 'hard',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 5
  {
    number: 5, title: 'Full Mock OA (company style)', level: 'Full mock OA', durationMin: 40, passPercent: 60,
    questions: [
      {
        id: 'ml-t5-q01', type: 'single',
        prompt: 'Which statement correctly describes how AI, machine learning and deep learning are related?',
        options: [
          'AI is a small part of machine learning',
          'Machine learning and deep learning are unrelated fields',
          'Deep learning is a subset of machine learning, and machine learning is a subset of AI',
          'Deep learning is just another name for AI',
        ],
        correct: [2],
        explanation: 'AI is the broad goal of smart machines. ML is one way to get there by learning from data, and deep learning is ML that uses neural networks with many layers.',
        topicTag: 'ML basics', topicSlug: 'ml-ai-ml-dl', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q02', type: 'single',
        prompt: 'A program learns to play a game by trying moves and getting points for winning and penalties for losing. Which type of learning is this?',
        options: ['Unsupervised learning', 'Reinforcement learning', 'Supervised regression', 'Dimensionality reduction'],
        correct: [1],
        explanation: 'An agent acting in an environment and learning from rewards and penalties is reinforcement learning. There is no fixed answer key as in supervised learning.',
        topicTag: 'ML basics', topicSlug: 'ml-types', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q03', type: 'single',
        prompt: 'Why should you build a simple baseline model, such as always predicting the average, before trying complex models?',
        options: [
          'It tells you whether a more complex model is actually adding value',
          'The baseline is always the model that gets deployed',
          'It replaces the need for a test set',
          'It lets you skip exploring the data',
        ],
        correct: [0],
        explanation: 'If a fancy model barely beats "predict the average", it is not worth its cost. The baseline gives you a score to beat.',
        topicTag: 'ML basics', topicSlug: 'ml-lifecycle', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q04', type: 'single',
        prompt: 'Monthly salaries (in thousand ₹) are 30, 32, 28, 31 and 1000. Which summary best represents a typical salary here?',
        options: ['Mean', 'Maximum', 'Standard deviation', 'Median'],
        correct: [3],
        explanation: 'The single 1000 pulls the mean up to 224.2, which nobody actually earns. The median (31) is the middle value and is not affected by one extreme outlier.',
        topicTag: 'Data preparation', topicSlug: 'ml-stats-basics', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q05', type: 'single',
        prompt: 'A news app wants recommendations that keep up as readers\' interests change every hour. Which way of training fits best?',
        options: [
          'Batch learning, retraining from scratch once a year',
          'Online learning, updating the model continuously with small chunks of new data',
          'Running PCA once and never retraining',
          'Training once and freezing the model forever',
        ],
        correct: [1],
        explanation: 'Online learning updates the model bit by bit as new data arrives, which suits fast-changing data. The risk is that bad incoming data can quickly spoil it, so it needs monitoring.',
        topicTag: 'ML basics', topicSlug: 'ml-batch-online', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q06', type: 'single',
        prompt: 'Why do we often drop one of the one-hot columns when using linear regression?',
        options: [
          'To save memory',
          'Because linear regression cannot read 0/1 values',
          'To avoid the dummy variable trap: one column can be predicted from the others, causing multicollinearity',
          'To give the categories an order',
        ],
        correct: [2],
        explanation: 'If you know all the other dummy columns are 0, the last one must be 1, so the columns are perfectly correlated. Dropping one removes that redundancy for linear models.',
        topicTag: 'Data preparation', topicSlug: 'ml-encoding', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q07', type: 'single',
        prompt: 'You fit a degree-15 polynomial to 20 data points. The training error is almost zero, but the curve wiggles wildly between points. What is the best fix?',
        options: [
          'Increase the degree to 25 so it fits even better',
          'Remove the test set so it cannot show the problem',
          'Stop scaling the features',
          'Use a lower degree or add Ridge/Lasso regularisation',
        ],
        correct: [3],
        explanation: 'A very high-degree curve passes through every point, including the noise, which is overfitting. A simpler curve or a penalty on large weights makes it generalise better.',
        topicTag: 'Regression', topicSlug: 'ml-regularization', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q08', type: 'single',
        prompt: 'What does the kernel trick allow an SVM to do?',
        options: [
          'Shrink the data to fewer dimensions to save memory',
          'Learn curved decision boundaries by working as if the data were in a higher-dimensional space, without actually computing that mapping',
          'Remove outliers before training',
          'Turn the SVM into a clustering algorithm',
        ],
        correct: [1],
        explanation: 'Kernels such as RBF compute similarities as if the points were mapped to a higher-dimensional space. A straight separator there becomes a curved boundary in the original space, and the costly mapping is never done.',
        topicTag: 'Classification', topicSlug: 'ml-svm', difficulty: 'hard',
      },
      {
        id: 'ml-t5-q09', type: 'single',
        prompt: 'In a Naive Bayes spam filter, why is Laplace smoothing used?',
        options: [
          'So that a word never seen in training does not make the whole probability zero',
          'To make the model train faster on GPUs',
          'To remove stop words like "the" and "is"',
          'To turn the model into a regression model',
        ],
        correct: [0],
        explanation: 'Naive Bayes multiplies word probabilities, so one zero wipes out everything. Adding a small count (like 1) to every word keeps unseen words from zeroing the result.',
        topicTag: 'Classification', topicSlug: 'ml-naive-bayes', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q10', type: 'single',
        prompt: 'In agglomerative hierarchical clustering, how do you get the final set of clusters?',
        options: [
          'Choose eps and min_samples',
          'Run gradient descent on the cluster centres',
          'Cut the dendrogram (merge tree) at a chosen height',
          'Keep the top principal components',
        ],
        correct: [2],
        explanation: 'Agglomerative clustering keeps merging the two closest clusters and records this as a dendrogram. Cutting the tree at a height gives you the clusters. eps and min_samples belong to DBSCAN.',
        topicTag: 'Clustering', topicSlug: 'ml-hierarchical-dbscan', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q11', type: 'single',
        prompt: 'A new user signs up with no history, so collaborative filtering has nothing to work with. What is this problem called, and what is a common fix?',
        options: [
          'Cold start; show popular items or use content features until there is history',
          'Concept drift; retrain the model every hour',
          'Overfitting; add more regularisation',
          'Data leakage; drop the user ID column',
        ],
        correct: [0],
        explanation: 'This is the cold start problem. Popular items, onboarding questions or item features (content-based filtering) are used until the user has some interactions.',
        topicTag: 'Recommender systems', topicSlug: 'ml-recommenders', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q12', type: 'single',
        prompt: 'When training gradient boosting (or a neural network) with early stopping, what does early stopping do?',
        options: [
          'Stops as soon as the training loss reaches zero',
          'Stops adding trees or epochs once the validation score has not improved for a set number of rounds',
          'Always stops after the first round',
          'Stops when the test-set score is at its best',
        ],
        correct: [1],
        explanation: 'Early stopping watches a validation set and stops when it stops improving, before the model starts memorising noise. Using the test set for this would leak information.',
        topicTag: 'Bias & variance', topicSlug: 'ml-boosting', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q13', type: 'single',
        prompt: 'In which situation does deep learning usually beat gradient-boosted trees?',
        options: [
          'A small table with 500 rows and 10 numeric columns',
          'When you need the most easily explained model',
          'Large amounts of unstructured data such as images, audio or text',
          'When you have very little data and no GPU',
        ],
        correct: [2],
        explanation: 'Deep neural networks shine on large unstructured data like images, sound and text. On small or medium tabular data, gradient boosting such as XGBoost is usually as good or better, and cheaper.',
        topicTag: 'Neural networks', topicSlug: 'ml-ai-ml-dl', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q14', type: 'single',
        prompt: 'In an interview you are asked to design a real-time card-fraud model. Which plan is the most sensible?',
        options: [
          'Train the largest neural network available first and report its accuracy',
          'Start with a logistic regression baseline, then gradient boosting; handle the class imbalance, tune for recall at an acceptable precision, and serve it behind a low-latency API with drift monitoring',
          'Cluster transactions with K-Means and report the silhouette score',
          'Train once on last year\'s data and never retrain',
        ],
        correct: [1],
        explanation: 'A good case-study answer covers baseline then stronger model, imbalance, a metric tied to business cost, and deployment with monitoring. Accuracy is misleading for fraud, and fraud patterns change over time.',
        topicTag: 'MLOps', topicSlug: 'ml-case-study', difficulty: 'hard',
      },
      {
        id: 'ml-t5-q15', type: 'single',
        prompt: 'Why use stratified K-fold cross-validation for a classification problem where only 5% of rows are positive?',
        options: [
          'It makes training faster',
          'It creates synthetic minority rows',
          'It stops future rows from leaking into training',
          'It keeps the same class ratio in every fold, so no fold ends up with almost no positives',
        ],
        correct: [3],
        explanation: 'With plain K-fold, some folds may get very few positives and give unreliable scores. Stratified folds each keep about 5% positives, so every score is comparable.',
        topicTag: 'Model validation', topicSlug: 'ml-cross-validation', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q16', type: 'multi',
        prompt: 'Which statements about PCA are true? (Select all that apply.)',
        options: [
          'It is unsupervised; it ignores the target column',
          'The principal components are at right angles (orthogonal) to each other',
          'Each principal component is easy to explain as one original feature',
          'You can keep just enough components to explain about 95% of the variance',
        ],
        correct: [0, 1, 3],
        explanation: 'PCA only looks at how the features vary, finds orthogonal directions, and lets you keep enough of them to cover most of the variance. Each component mixes many original features, so components are hard to interpret.',
        topicTag: 'Dimensionality reduction', topicSlug: 'ml-pca', difficulty: 'hard',
      },
      {
        id: 'ml-t5-q17', type: 'multi',
        prompt: 'Which of these help when training a classifier on a heavily imbalanced dataset? (Select all that apply.)',
        options: [
          'Setting class_weight="balanced" so mistakes on the rare class cost more',
          'Reporting only accuracy',
          'Tuning the decision threshold instead of always using 0.5',
          'Oversampling the minority class in the training data, for example with SMOTE',
        ],
        correct: [0, 2, 3],
        explanation: 'Class weights, threshold tuning and oversampling the training data all help the model pay attention to the rare class. Accuracy hides the problem, so use recall, precision, F1 or PR-AUC.',
        topicTag: 'Data preparation', topicSlug: 'ml-imbalanced', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q18', type: 'multi',
        prompt: 'Which statements about regression metrics are true? (Select all that apply.)',
        options: [
          'MAE is measured in the squared units of the target',
          'RMSE is always greater than or equal to MAE on the same predictions',
          'MSE punishes large errors more than MAE does',
          'An R² of 1 means the predictions are perfect',
        ],
        correct: [1, 2, 3],
        explanation: 'Squaring makes big errors count more, which is why RMSE is never below MAE. R² = 1 means zero error. MAE is in the same units as the target; it is MSE that uses squared units.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-regression-metrics', difficulty: 'hard',
      },
      {
        id: 'ml-t5-q19', type: 'multi',
        prompt: 'Which of these are common reasons ML projects fail? (Select all that apply.)',
        options: [
          'Training data that does not represent the real users',
          'Splitting the data into train and test sets',
          'Noisy or wrong labels',
          'Data drift after the model is deployed',
        ],
        correct: [0, 2, 3],
        explanation: 'Most failures come from data: unrepresentative samples, bad labels and inputs that change after launch. A train/test split is a good practice, not a cause of failure.',
        topicTag: 'ML basics', topicSlug: 'ml-challenges', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q20', type: 'multi',
        prompt: 'Which statements about recommender systems are true? (Select all that apply.)',
        options: [
          'Content-based filtering recommends items similar to ones the user liked, using item features',
          'Collaborative filtering uses patterns in what similar users liked',
          'Collaborative filtering needs no user interaction data at all',
          'Matrix factorisation learns hidden "taste" vectors for users and items from the ratings table',
        ],
        correct: [0, 1, 3],
        explanation: 'Content-based filtering uses item features, while collaborative filtering and matrix factorisation learn from the user–item interaction table. Without interactions, collaborative filtering has nothing to learn from.',
        topicTag: 'Recommender systems', topicSlug: 'ml-recommenders', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q21', type: 'output',
        prompt: 'What does this code print?',
        code: `import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

scores = [-2, 0, 3]
probs = [round(sigmoid(z), 2) for z in scores]
labels = [1 if p >= 0.5 else 0 for p in probs]
print(probs, labels)`,
        lang: 'python',
        options: [
          '[0.12, 0.5, 0.95] [0, 0, 1]',
          '[0.12, 0.5, 0.95] [0, 1, 1]',
          '[0.88, 0.5, 0.05] [1, 1, 0]',
          '[-2, 0, 3] [0, 0, 1]',
        ],
        correct: [1],
        explanation: 'The sigmoid turns −2, 0 and 3 into about 0.12, 0.5 and 0.95. The threshold uses >=, so the score of exactly 0.5 is labelled 1, giving [0, 1, 1].',
        topicTag: 'Classification', topicSlug: 'ml-logistic-regression', difficulty: 'easy',
      },
      {
        id: 'ml-t5-q22', type: 'output',
        prompt: 'What does this code print? (One assignment-and-update step of K-Means.)',
        code: `import math
points = [(1, 1), (2, 3), (9, 8), (5, 6)]
centres = [(0, 0), (10, 10)]
clusters = [[], []]
for p in points:
    nearest = min(range(2), key=lambda i: math.dist(p, centres[i]))
    clusters[nearest].append(p)
new = [(sum(x for x, _ in c) / len(c), sum(y for _, y in c) / len(c)) for c in clusters]
print(new)`,
        lang: 'python',
        options: [
          '[(1.5, 2.0), (7.0, 7.0)]',
          '[(0, 0), (10, 10)]',
          '[(1.5, 2.0), (9.0, 8.0)]',
          '[(3.0, 4.0), (7.0, 7.0)]',
        ],
        correct: [0],
        explanation: '(5, 6) is about 6.4 from (10, 10) but 7.8 from (0, 0), so it joins the second cluster with (9, 8). Each centre then moves to the mean of its points: (1.5, 2.0) and (7.0, 7.0).',
        topicTag: 'Clustering', topicSlug: 'ml-kmeans', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q23', type: 'output',
        prompt: 'What does this code print?',
        code: `import math
actual = [10, 10, 10, 10]
pred = [11, 9, 10, 18]
errors = [a - p for a, p in zip(actual, pred)]
mae = sum(abs(e) for e in errors) / len(errors)
rmse = math.sqrt(sum(e * e for e in errors) / len(errors))
print(mae, round(rmse, 2))`,
        lang: 'python',
        options: ['2.5 16.5', '4.06 2.5', '2.5 4.06', '-2.0 4.06'],
        correct: [2],
        explanation: 'The absolute errors are 1, 1, 0 and 8, so MAE = 10 / 4 = 2.5. The squared errors average 66 / 4 = 16.5 (the MSE), and its square root is about 4.06. The single big miss of 8 pushes RMSE well above MAE.',
        topicTag: 'Evaluation metrics', topicSlug: 'ml-regression-metrics', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q24', type: 'output',
        prompt: 'What does this code print?',
        code: `import statistics
ages = [25, None, 35, None, 40, 90]
known = [a for a in ages if a is not None]
fill = statistics.median(known)
print([fill if a is None else a for a in ages])`,
        lang: 'python',
        options: [
          '[25, 47.5, 35, 47.5, 40, 90]',
          '[25, 35, 35, 35, 40, 90]',
          '[25, 0, 35, 0, 40, 90]',
          '[25, 37.5, 35, 37.5, 40, 90]',
        ],
        correct: [3],
        explanation: 'The known ages are 25, 35, 40 and 90. With an even count the median is the average of the two middle values, (35 + 40) / 2 = 37.5. The mean would be 47.5, pulled up by the 90.',
        topicTag: 'Data preparation', topicSlug: 'ml-missing-values', difficulty: 'medium',
      },
      {
        id: 'ml-t5-q25', type: 'output',
        prompt: 'What does this code print? (Each row holds one tree\'s predictions for 3 samples.)',
        code: `from collections import Counter
trees = [[1, 0, 1], [1, 1, 0], [0, 0, 1], [1, 0, 0], [1, 1, 1]]
final = [Counter(col).most_common(1)[0][0] for col in zip(*trees)]
print(final)`,
        lang: 'python',
        options: ['[1, 0, 1]', '[4, 2, 3]', '[1, 1, 0, 0, 1]', '[1, 1, 1]'],
        correct: [0],
        explanation: 'zip(*trees) groups the votes per sample (column). Sample 1 gets four 1s, sample 2 gets three 0s, and sample 3 gets three 1s, so the majority votes are [1, 0, 1]. This is how a random forest combines its trees.',
        topicTag: 'Trees & ensembles', topicSlug: 'ml-random-forest', difficulty: 'hard',
      },
    ],
  },
];
