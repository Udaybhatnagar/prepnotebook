import { V, search } from '../videos.js';

const cx = (q) => search(`CampusX ${q} Hindi`);
const hi = (q) => search(`${q} in Hindi`);

export default {
  slug: 'ai', name: 'AI & GenAI', code: 'AI', bg: '#EDE9FE', fg: '#5B21B6',
  sub: 'Deep learning → transformers → LLMs → RAG → agents',
  description: 'The full path from a single neuron to ChatGPT-style apps: deep learning, NLP and transformers, how LLMs are trained and used, RAG, function calling and AI agents — all in simple words, with a Hinglish summary and a ready interview answer in every lesson.',
  tracks: ['Deep Learning', 'NLP & Transformers', 'LLMs & GenAI', 'RAG & Agents', 'AI Basics & Safety'],
  videos: [V.campusDl, V.genAiHindi, V.gsAi, hi('LLM RAG explained')],
  trackVideos: {
    'Deep Learning': [V.campusDl],
    'NLP & Transformers': [V.campusDl],
    'LLMs & GenAI': [V.genAiHindi],
    'RAG & Agents': [V.genAiHindi],
    'AI Basics & Safety': [V.gsAi],
  },
  topics: [
    // ====================================================== Deep Learning
    {
      slug: 'ai-what-is-dl', track: 'Deep Learning', level: 'Beginner', mins: 6, title: 'What is deep learning?',
      summary: 'Machine learning with many-layer neural networks',
      oneLine: 'Deep learning is machine learning that uses neural networks with many layers, which learn features by themselves from raw data like images, audio and text.',
      why: 'The starting point of every AI interview.',
      steps: [
        ['Classic ML', 'You hand-make features (like “number of rooms”), the model learns weights.'],
        ['Deep learning', 'You give raw data (pixels, words); the layers learn the features themselves.'],
        ['Layers build up', 'Early layers find simple things (edges), later layers find complex things (faces).'],
        ['Why now', 'Huge data, GPUs, and better techniques made it practical after ~2012.'],
      ],
      analogy: 'Classic ML is a chef who needs pre-cut vegetables; deep learning is a chef who can start from whole vegetables.',
      hinglish: 'Classic ML ko features khud banake dene padte hain. Deep learning raw data (photo, text) se khud features seekh leta hai — bas data aur GPU chahiye.',
      code: null,
      points: ['Needs lots of data and compute', 'Best for images, speech, text', 'Harder to explain than a decision tree'],
      mistakes: ['Using deep learning on a tiny tabular dataset'],
      say: '“Deep learning is a subset of ML that uses multi-layer neural networks to learn hierarchical features directly from raw data. It excels on unstructured data like images, audio and text when there’s lots of data and compute, while classic ML often wins on small tabular data.”',
      qa: [
        ['Deep learning vs machine learning?', 'ML usually needs hand-crafted features; DL learns features automatically with many layers, needs more data and compute, and shines on unstructured data.'],
        ['Why did deep learning take off only recently?', 'Large datasets, powerful GPUs, and better methods (ReLU, dropout, better initialisation, transformers).'],
      ],
      videos: [V.campusDl],
    },
    {
      slug: 'ai-perceptron', track: 'Deep Learning', level: 'Beginner', mins: 6, title: 'The perceptron (a single neuron)',
      summary: 'Weighted sum + decision',
      oneLine: 'A perceptron takes inputs, multiplies each by a weight, adds them up with a bias, and fires “yes” if the total is big enough.',
      why: 'Every neural network is just many of these joined together.',
      steps: [
        ['Inputs', 'Numbers like x1 = hours studied, x2 = hours slept.'],
        ['Weights', 'How important each input is (w1, w2).'],
        ['Sum', 'z = w1·x1 + w2·x2 + b.'],
        ['Activation', 'If z > 0 → 1 (pass), else 0 (fail).'],
        ['Learning', 'When wrong, nudge the weights toward the right answer.'],
      ],
      analogy: 'Deciding to go out: weather (weight 3), friends coming (weight 5), money (weight 2). If the total crosses your mood threshold, you go.',
      hinglish: 'Har input ko uski importance (weight) se multiply karo, jod do — total zyada hai toh “haan”, warna “na”. Yahi ek neuron hai.',
      code: `def perceptron(x, w, b):
    z = sum(xi * wi for xi, wi in zip(x, w)) + b
    return 1 if z > 0 else 0

perceptron([6, 7], [0.5, 0.3], -4)   # 6*0.5 + 7*0.3 - 4 = 1.1 → 1`, lang: 'python',
      codeNote: 'That’s the whole neuron: multiply, add, compare.',
      points: ['A single perceptron can only draw a straight line', 'It can’t solve XOR — you need more layers'],
      mistakes: [],
      say: '“A perceptron computes a weighted sum of inputs plus a bias and applies a step activation. It’s a linear classifier, so it can’t solve non-linear problems like XOR — which is why we stack neurons into multi-layer networks with non-linear activations.”',
      qa: [
        ['Why can’t a single perceptron solve XOR?', 'XOR isn’t linearly separable — no single straight line splits the classes. A hidden layer with non-linear activation is needed.'],
      ],
      videos: [cx('perceptron')],
    },
    {
      slug: 'ai-neural-network', track: 'Deep Learning', level: 'Beginner', mins: 8, title: 'Neural networks: layers and the forward pass',
      summary: 'How a network turns input into output',
      oneLine: 'A neural network is layers of neurons: each layer takes the previous layer’s outputs, does weighted sums, applies an activation, and passes the result on.',
      why: 'You must be able to describe what happens inside a network.',
      steps: [
        ['Input layer', 'The raw numbers (pixels, features).'],
        ['Hidden layers', 'Each neuron: weighted sum + bias → activation. Many neurons per layer.'],
        ['Output layer', 'Gives the answer — one number for regression, probabilities for classes.'],
        ['Forward pass', 'Data flows left to right to make a prediction.'],
        ['Parameters', 'All the weights and biases — millions in big networks — are what training adjusts.'],
      ],
      analogy: 'A team passing notes: each person adds their bit of judgement and passes it on; the last person announces the answer.',
      hinglish: 'Layers ki line hai — har layer pichli layer ka output leti hai, weights se multiply karti hai, activation lagati hai aur aage bhej deti hai.',
      code: `import torch.nn as nn
model = nn.Sequential(
    nn.Linear(20, 64), nn.ReLU(),     # hidden layer 1
    nn.Linear(64, 32), nn.ReLU(),     # hidden layer 2
    nn.Linear(32, 1),  nn.Sigmoid(),  # output: probability
)`, lang: 'python',
      codeNote: '20 inputs → 64 → 32 → 1 probability. That’s a full binary classifier.',
      points: ['More layers = can learn more complex patterns', 'Also called MLP (multi-layer perceptron) or dense network'],
      mistakes: [],
      say: '“A neural network stacks layers of neurons; each computes a weighted sum plus bias and applies a non-linear activation. Data flows through the forward pass to the output layer, and training adjusts all the weights and biases with backpropagation and gradient descent.”',
      qa: [
        ['What is a hidden layer?', 'Any layer between input and output. It learns intermediate features of the data.'],
        ['How many parameters does a Linear(20, 64) layer have?', '20×64 weights + 64 biases = 1,344.'],
      ],
      videos: [cx('multi layer perceptron'), cx('forward propagation')],
    },
    {
      slug: 'ai-activations', track: 'Deep Learning', level: 'Beginner', mins: 7, title: 'Activation functions: ReLU, sigmoid, tanh, softmax',
      summary: 'Adding the “bend” to networks',
      oneLine: 'Activation functions add non-linearity so a network can learn curved, complex patterns instead of only straight lines.',
      why: 'Very common: “why do we need activations?” and “which one where?”',
      steps: [
        ['Without them', 'Stacking linear layers is still just one linear layer.'],
        ['ReLU', 'max(0, x). Default for hidden layers — fast and avoids vanishing gradients.'],
        ['Sigmoid', 'Squashes to 0–1. Use in the output for yes/no problems.'],
        ['Tanh', 'Squashes to −1 to 1. Used in some RNNs.'],
        ['Softmax', 'Turns scores into probabilities that add up to 1 — output for multi-class.'],
      ],
      analogy: 'Without activations, the network is like a ruler — it can only draw straight lines. Activations turn it into a flexible wire.',
      hinglish: 'Activation na ho toh kitni bhi layers lagao, sab milke ek seedhi line hi rahegi. ReLU hidden layers mein, sigmoid/softmax output mein.',
      code: `import numpy as np
relu = lambda x: np.maximum(0, x)
sigmoid = lambda x: 1 / (1 + np.exp(-x))
softmax = lambda z: np.exp(z) / np.exp(z).sum()
print(softmax(np.array([2.0, 1.0, 0.1])))   # [0.66 0.24 0.10]`, lang: 'python',
      codeNote: 'Softmax turns raw scores into probabilities that sum to 1.',
      points: ['Dying ReLU: neurons stuck at 0 → Leaky ReLU / GELU', 'GELU is used in transformers'],
      mistakes: ['Using sigmoid in every hidden layer of a deep network'],
      say: '“Activations add non-linearity; without them a deep network collapses into a linear model. I use ReLU or variants like GELU in hidden layers, sigmoid for binary outputs, and softmax for multi-class outputs.”',
      qa: [
        ['Why is ReLU preferred over sigmoid in hidden layers?', 'It’s cheap and its gradient doesn’t shrink for positive inputs, so deep networks train faster without vanishing gradients.'],
        ['What is the dying ReLU problem?', 'Neurons whose inputs stay negative output 0 forever and stop learning; Leaky ReLU gives a small slope for negatives to fix it.'],
      ],
      videos: [cx('activation functions')],
    },
    {
      slug: 'ai-loss-functions', track: 'Deep Learning', level: 'Beginner', mins: 6, title: 'Loss functions',
      summary: 'A score for how wrong the model is',
      oneLine: 'A loss function gives one number that says how wrong the predictions are; training tries to make it as small as possible.',
      why: 'Choosing the right loss is a basic design decision.',
      steps: [
        ['Regression', 'MSE (punishes big errors), MAE (robust to outliers), Huber (mix).'],
        ['Binary classification', 'Binary cross-entropy (log loss) with a sigmoid output.'],
        ['Multi-class', 'Categorical cross-entropy with softmax.'],
        ['Training goal', 'Lower loss on training data, while watching validation loss for overfitting.'],
      ],
      analogy: 'The loss is the teacher’s red pen: more red marks = bigger loss; you study to reduce the red.',
      hinglish: 'Loss ek number hai jo batata hai model kitna galat hai. Training ka kaam hai isse kam karna.',
      code: `import torch.nn as nn
nn.MSELoss()            # regression
nn.BCEWithLogitsLoss()  # binary (includes sigmoid)
nn.CrossEntropyLoss()   # multi-class (includes softmax)`, lang: 'python',
      codeNote: 'PyTorch’s cross-entropy losses expect raw scores (logits) — they apply sigmoid/softmax inside.',
      points: ['Loss is for training; metrics (accuracy, F1) are for reporting', 'Cross-entropy punishes confident wrong answers heavily'],
      mistakes: [],
      say: '“The loss function quantifies prediction error and is what gradient descent minimises: MSE or MAE for regression, binary cross-entropy for two classes, and categorical cross-entropy with softmax for multi-class problems.”',
      qa: [
        ['Loss vs metric?', 'Loss is the smooth function the model optimises during training; metrics like accuracy or F1 are what humans use to judge results and may not be differentiable.'],
      ],
      videos: [cx('loss functions deep learning')],
    },
    {
      slug: 'ai-backprop', track: 'Deep Learning', level: 'Intermediate', mins: 9, title: 'Backpropagation',
      summary: 'How the network finds which weights to blame',
      oneLine: 'Backpropagation works out how much each weight contributed to the error, going backwards from the output, so gradient descent can fix every weight.',
      why: 'The core of how every neural network learns.',
      steps: [
        ['Forward pass', 'Make a prediction and compute the loss.'],
        ['Start at the end', 'How does the loss change if the output changes?'],
        ['Chain rule', 'Pass that blame backwards, layer by layer, to every weight.'],
        ['Update', 'Each weight moves a little opposite to its gradient (gradient descent).'],
        ['Repeat', 'For every mini-batch, for many epochs.'],
      ],
      analogy: 'After a team loses, the coach traces back each player’s part in the mistake and tells each one exactly what to adjust.',
      hinglish: 'Galti output pe dikhi — ab peeche jaate hue har weight ko batao ki uski kitni galti thi, aur usi hisaab se thoda sudhaar karo.',
      code: `loss = loss_fn(model(xb), yb)   # forward
optimizer.zero_grad()
loss.backward()                  # backprop: compute all gradients
optimizer.step()                 # gradient descent update`, lang: 'python',
      codeNote: 'These four lines are the heart of every PyTorch training loop.',
      points: ['Uses the chain rule of calculus', 'Frameworks compute it automatically (autograd)'],
      mistakes: ['Forgetting zero_grad() so gradients keep adding up'],
      say: '“Backpropagation computes the gradient of the loss with respect to every parameter by applying the chain rule backwards from the output layer. An optimizer like SGD or Adam then uses those gradients to update the weights. Frameworks do this automatically with autograd.”',
      qa: [
        ['What is backpropagation?', 'The algorithm that efficiently computes gradients of the loss for all weights using the chain rule, from the output layer back to the input.'],
        ['Backprop vs gradient descent?', 'Backprop computes the gradients; gradient descent (or Adam) uses them to update the weights.'],
      ],
      videos: [cx('backpropagation')],
    },
    {
      slug: 'ai-optimizers', track: 'Deep Learning', level: 'Intermediate', mins: 7, title: 'Optimizers: SGD, momentum, Adam',
      summary: 'Smarter ways to walk downhill',
      oneLine: 'Optimizers decide how to update weights using gradients; Adam is the popular default because it adapts the step size for each weight.',
      why: 'Asked to check practical training knowledge.',
      steps: [
        ['SGD', 'Plain gradient descent on mini-batches.'],
        ['Momentum', 'Keeps some speed from previous steps — rolls through small bumps faster.'],
        ['RMSProp', 'Scales steps by recent gradient size per weight.'],
        ['Adam', 'Momentum + RMSProp. Works well out of the box.'],
        ['Learning-rate schedule', 'Start bigger, reduce over time (warm-up + decay is common).'],
      ],
      analogy: 'SGD walks step by step; momentum is a ball rolling downhill that keeps its speed; Adam is a smart walker who takes small steps on steep paths and bigger ones on flat paths.',
      hinglish: 'SGD seedha kadam leta hai, momentum ball ki tarah speed pakadta hai, Adam har weight ke liye khud kadam ka size adjust karta hai.',
      code: `import torch
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)`, lang: 'python',
      codeNote: 'AdamW is Adam with proper weight decay — the usual choice for transformers.',
      points: ['Learning rate is still the most important setting', 'SGD + momentum can generalise slightly better on vision tasks'],
      mistakes: [],
      say: '“Optimizers update weights from gradients. SGD uses a fixed step, momentum accumulates past gradients to speed through flat regions, RMSProp adapts per-parameter step sizes, and Adam combines both — AdamW with a learning-rate schedule is the standard default today.”',
      qa: [
        ['Why is Adam popular?', 'It adapts the learning rate per parameter and uses momentum, so it converges quickly with little tuning.'],
      ],
      videos: [cx('optimizers adam momentum')],
    },
    {
      slug: 'ai-dl-regularization', track: 'Deep Learning', level: 'Intermediate', mins: 7, title: 'Dropout, batch norm and early stopping',
      summary: 'Stopping deep networks from overfitting',
      oneLine: 'Dropout randomly switches off neurons during training, batch normalisation keeps layer inputs stable, and early stopping halts training when validation loss stops improving.',
      why: 'Standard tools you must name when asked about overfitting in deep learning.',
      steps: [
        ['Dropout', 'Each step, randomly ignore some neurons (e.g. 20%). The network can’t rely on any single one.'],
        ['Batch normalisation', 'Normalise each layer’s inputs per mini-batch — faster, more stable training.'],
        ['Early stopping', 'Stop when validation loss hasn’t improved for a few epochs; keep the best weights.'],
        ['Weight decay', 'L2 penalty on weights.'],
        ['Data augmentation', 'Flip/crop/rotate images to create more varied training data.'],
      ],
      analogy: 'Dropout is like practising cricket with random teammates missing — everyone learns to play well, not just depend on the star.',
      hinglish: 'Dropout mein training ke time kuch neurons ko chhutti de do, taaki network kisi ek pe depend na kare. Validation loss badhne lage toh training rok do.',
      code: `nn.Sequential(nn.Linear(128, 64), nn.BatchNorm1d(64), nn.ReLU(), nn.Dropout(0.2))`, lang: 'python',
      codeNote: 'Dropout is active only in model.train(); model.eval() turns it off for predictions.',
      points: ['Call model.eval() before validation/inference', 'Transformers use LayerNorm instead of BatchNorm'],
      mistakes: ['Forgetting model.eval() — predictions become random'],
      say: '“To regularise deep networks I use dropout, weight decay, data augmentation and early stopping on validation loss, and batch or layer normalisation to stabilise training. Dropout is only active during training.”',
      qa: [
        ['How does dropout reduce overfitting?', 'By randomly dropping neurons during training, it prevents co-adaptation and acts like training an ensemble of smaller networks.'],
        ['BatchNorm vs LayerNorm?', 'BatchNorm normalises across the batch for each feature; LayerNorm normalises across features for each example — better for variable-length sequences, used in transformers.'],
      ],
      videos: [cx('dropout batch normalization')],
    },
    {
      slug: 'ai-vanishing-gradients', track: 'Deep Learning', level: 'Intermediate', mins: 7, title: 'Vanishing and exploding gradients',
      summary: 'Why very deep networks were hard to train',
      oneLine: 'In deep networks, gradients can shrink to almost zero (vanishing) or blow up (exploding) as they travel back, so early layers stop learning or training breaks.',
      why: 'Explains why ReLU, good initialisation, residual connections and LSTMs exist.',
      steps: [
        ['Cause', 'Backprop multiplies many small (or large) numbers together across layers.'],
        ['Vanishing', 'Gradients → 0; early layers barely learn. Common with sigmoid/tanh.'],
        ['Exploding', 'Gradients → huge; loss becomes NaN. Common in RNNs.'],
        ['Fixes', 'ReLU, He/Xavier initialisation, batch/layer norm, residual (skip) connections, gradient clipping, LSTM/GRU.'],
      ],
      analogy: 'Whisper game: after 50 people, the message fades to nothing (vanishing) — or someone keeps shouting louder until it’s noise (exploding).',
      hinglish: 'Gradient peeche jaate-jaate ya toh gaayab ho jaata hai ya bahut bada ho jaata hai. ReLU, skip connections aur clipping se theek karte hain.',
      code: `torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)  # stop explosions`, lang: 'python',
      codeNote: 'Gradient clipping caps the gradient size before the optimizer step.',
      points: ['ResNets made 100+ layer networks trainable with skip connections', 'Transformers use residuals + LayerNorm everywhere'],
      mistakes: [],
      say: '“Vanishing gradients happen when repeated multiplication of small derivatives makes early-layer gradients near zero; exploding gradients are the opposite. Fixes include ReLU-family activations, proper initialisation, normalisation, residual connections, gradient clipping and gated RNNs like LSTMs.”',
      qa: [
        ['How do residual connections help?', 'They add the layer’s input to its output, giving gradients a direct path backwards so they don’t vanish through many layers.'],
      ],
      videos: [cx('vanishing gradient problem')],
    },
    {
      slug: 'ai-cnn', track: 'Deep Learning', level: 'Intermediate', mins: 9, title: 'Convolutional Neural Networks (CNNs)',
      summary: 'How computers see images',
      oneLine: 'A CNN slides small filters over an image to detect patterns — edges first, then shapes, then whole objects.',
      why: 'The standard architecture for images; asked in any vision role.',
      steps: [
        ['Image as numbers', 'A colour image is a 3D array: height × width × 3 colours.'],
        ['Convolution', 'A small filter (3×3) slides across the image and lights up where its pattern appears.'],
        ['Many filters', 'Each learns a different pattern; stacking layers builds complex features.'],
        ['Pooling', 'Shrinks the image (max pooling), keeping the strongest signals.'],
        ['Classify', 'Flatten and use dense layers + softmax to name the object.'],
      ],
      analogy: 'A magnifying glass moving across a photo, noting “edge here, eye here, nose here” until it says “that’s a cat”.',
      hinglish: 'Chhota filter poori photo pe slide karta hai — pehle edges dikhte hain, phir aakar, phir poori cheez. Aise CNN photo pehchanta hai.',
      code: `nn.Sequential(
    nn.Conv2d(3, 32, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(32, 64, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(64 * 8 * 8, 10))   # 32×32 images → 10 classes`, lang: 'python',
      codeNote: 'Two conv+pool blocks shrink 32×32 to 8×8 while learning 64 feature maps.',
      points: ['Weight sharing → far fewer parameters than dense layers', 'Famous: LeNet, AlexNet, VGG, ResNet', 'Used in medical scans, self-driving, face unlock'],
      mistakes: [],
      say: '“CNNs apply learnable filters that slide over the image, sharing weights so they detect the same pattern anywhere. Stacked convolution and pooling layers learn a hierarchy from edges to objects, followed by dense layers for classification — much more parameter-efficient than fully connected networks.”',
      qa: [
        ['Why are CNNs better than dense networks for images?', 'Convolutions capture local patterns and share weights across positions, so they need far fewer parameters and handle shifted objects better.'],
        ['What does pooling do?', 'Downsamples feature maps, reducing size and computation and making detection a bit robust to small shifts.'],
      ],
      videos: [cx('CNN convolutional neural network')],
    },
    {
      slug: 'ai-transfer-learning', track: 'Deep Learning', level: 'Intermediate', mins: 6, title: 'Transfer learning and pre-trained models',
      summary: 'Reuse a model that already learned a lot',
      oneLine: 'Transfer learning takes a model trained on a huge dataset and adapts it to your smaller task, saving time and data.',
      why: 'This is how almost all real projects start.',
      steps: [
        ['Pick a pre-trained model', 'ResNet for images, BERT for text, etc.'],
        ['Freeze', 'Keep its learned layers fixed at first.'],
        ['Replace the head', 'Swap the last layer for your own classes.'],
        ['Fine-tune', 'Train the new head; then optionally unfreeze some layers with a small learning rate.'],
      ],
      analogy: 'Someone who already drives a car learns to drive a truck much faster than a total beginner.',
      hinglish: 'Jo model pehle se laakhon photos se seekh chuka hai, usse le lo aur sirf aakhri hissa apne kaam ke liye train karo — kam data, kam time.',
      code: `from torchvision.models import resnet18, ResNet18_Weights
model = resnet18(weights=ResNet18_Weights.DEFAULT)
for p in model.parameters(): p.requires_grad = False
model.fc = nn.Linear(model.fc.in_features, 5)   # 5 new classes`, lang: 'python',
      codeNote: 'Only the new last layer will learn at first.',
      points: ['Works with a few hundred images per class', 'Same idea powers fine-tuning LLMs'],
      mistakes: [],
      say: '“Transfer learning reuses a model pre-trained on a large dataset: I freeze the backbone, replace the output head for my classes, train it, then optionally unfreeze top layers with a low learning rate. It needs far less data and compute than training from scratch.”',
      qa: [
        ['When is transfer learning useful?', 'When you have limited labelled data or compute and a related pre-trained model exists.'],
      ],
      videos: [cx('transfer learning')],
    },
    {
      slug: 'ai-rnn-lstm', track: 'Deep Learning', level: 'Intermediate', mins: 8, title: 'RNNs, LSTMs and GRUs',
      summary: 'Networks with memory for sequences',
      oneLine: 'RNNs read a sequence one step at a time and carry a memory forward; LSTMs and GRUs add gates so that memory lasts longer.',
      why: 'Historic but still asked — and explains why transformers took over.',
      steps: [
        ['Sequence data', 'Words in a sentence, prices over days — order matters.'],
        ['RNN', 'At each step: new input + previous hidden state → new hidden state.'],
        ['Problem', 'Long sequences → vanishing gradients, forgets early words.'],
        ['LSTM', 'Forget, input and output gates + a cell state decide what to keep.'],
        ['GRU', 'A simpler LSTM with two gates. Then transformers replaced both for most text tasks.'],
      ],
      analogy: 'Reading a story word by word while keeping notes in a small diary; LSTM decides which notes to keep and which to erase.',
      hinglish: 'RNN ek-ek word padhta hai aur yaad aage le jaata hai, par lambi baat bhool jaata hai. LSTM ke gates decide karte hain kya yaad rakhna hai.',
      code: `lstm = nn.LSTM(input_size=100, hidden_size=128, batch_first=True)
out, (h, c) = lstm(x)   # x: (batch, seq_len, 100)`, lang: 'python',
      codeNote: 'h is the hidden state, c is the LSTM’s longer-term cell state.',
      points: ['Can’t be parallelised across time steps — slow', 'Still used for small time-series tasks'],
      mistakes: [],
      say: '“RNNs process sequences step by step, passing a hidden state forward, but struggle with long-range dependencies due to vanishing gradients. LSTMs and GRUs add gating to preserve information longer. Transformers replaced them for most NLP because attention handles long context and trains in parallel.”',
      qa: [
        ['RNN vs LSTM?', 'LSTMs add input, forget and output gates plus a cell state, so they remember information over much longer sequences than plain RNNs.'],
        ['Why did transformers replace RNNs?', 'Transformers process all tokens in parallel and use attention to connect any two positions directly, so they train faster and capture long context better.'],
      ],
      videos: [cx('RNN LSTM')],
    },

    // ====================================================== NLP & Transformers
    {
      slug: 'ai-nlp-basics', track: 'NLP & Transformers', level: 'Beginner', mins: 6, title: 'NLP basics: tokenisation, stemming, lemmatisation',
      summary: 'Turning raw text into clean pieces',
      oneLine: 'NLP starts by breaking text into tokens and cleaning it — lowercasing, removing stop words, and reducing words to their root.',
      why: 'Foundation for every text interview question.',
      steps: [
        ['Tokenisation', 'Split text into words or sub-words: “I’m learning” → [“I”, “’m”, “learning”].'],
        ['Normalise', 'Lowercase, remove punctuation/extra spaces.'],
        ['Stop words', 'Remove very common words (“the”, “is”) for classic models.'],
        ['Stemming', 'Chop endings: “running” → “run”, “studies” → “studi”. Fast but crude.'],
        ['Lemmatisation', 'Dictionary root: “better” → “good”, “studies” → “study”. Slower but correct.'],
      ],
      analogy: 'Before cooking dal, you sort the grains and remove stones — text needs the same cleaning before modelling.',
      hinglish: 'Text ko tukdon (tokens) mein todo, saaf karo, aur words ko unki jad (root) tak laao — tab model samajh paata hai.',
      code: `import nltk
from nltk.stem import PorterStemmer, WordNetLemmatizer
PorterStemmer().stem("studies")              # 'studi'
WordNetLemmatizer().lemmatize("studies")     # 'study'`, lang: 'python',
      codeNote: 'Stemming just chops; lemmatisation returns a real word.',
      points: ['LLMs use sub-word tokenisers (BPE) and skip most cleaning', 'Cleaning still helps classic models like TF-IDF + logistic regression'],
      mistakes: [],
      say: '“Classic NLP preprocessing tokenises text, normalises case and punctuation, removes stop words, and reduces words with stemming — rule-based chopping — or lemmatisation, which uses vocabulary to return the dictionary form. Modern LLMs use sub-word tokenisation instead.”',
      qa: [
        ['Stemming vs lemmatisation?', 'Stemming chops suffixes with rules and may produce non-words; lemmatisation uses a dictionary and grammar to return the real base word.'],
      ],
      videos: [cx('NLP text preprocessing')],
    },
    {
      slug: 'ai-text-vectors', track: 'NLP & Transformers', level: 'Beginner', mins: 7, title: 'Bag of Words and TF-IDF',
      summary: 'Turning text into numbers (classic way)',
      oneLine: 'Bag of Words counts how often each word appears; TF-IDF also lowers the weight of words that appear in every document.',
      why: 'Classic baseline for text classification and search.',
      steps: [
        ['Vocabulary', 'List every unique word in the documents.'],
        ['Bag of Words', 'Each document becomes a vector of word counts.'],
        ['TF', 'Term frequency: how often a word appears in this document.'],
        ['IDF', 'Inverse document frequency: rare across documents → more important.'],
        ['TF × IDF', 'High for words that are frequent here but rare elsewhere — the useful keywords.'],
      ],
      analogy: 'In cricket match reports, “match” appears everywhere (low value), but “hat-trick” is rare and tells you what was special.',
      hinglish: 'Har document mein words gino. Jo word har jagah hai (jaise “the”), uski value kam; jo kam jagah hai par yahan zyada hai, wo important.',
      code: `from sklearn.feature_extraction.text import TfidfVectorizer
vec = TfidfVectorizer(ngram_range=(1, 2), min_df=2)
X = vec.fit_transform(reviews)   # sparse matrix: documents × words`, lang: 'python',
      codeNote: 'ngram_range=(1,2) also captures two-word phrases like “not good”.',
      points: ['Ignores word order and meaning', 'Very fast and strong baseline with logistic regression'],
      mistakes: [],
      say: '“Bag of Words represents a document by word counts; TF-IDF weights each term by its frequency in the document times the log inverse of how many documents contain it, highlighting distinctive words. Both ignore word order and semantics, which embeddings address.”',
      qa: [
        ['What is the main limitation of TF-IDF?', 'It ignores word order and meaning — “good” and “great” are unrelated columns.'],
      ],
      videos: [cx('bag of words TF IDF')],
    },
    {
      slug: 'ai-embeddings', track: 'NLP & Transformers', level: 'Intermediate', mins: 8, title: 'Word embeddings and semantic similarity',
      summary: 'Meaning as numbers',
      oneLine: 'An embedding turns a word or sentence into a list of numbers where similar meanings end up close together.',
      why: 'The basis of semantic search, RAG and every LLM.',
      steps: [
        ['Dense vectors', 'Each word → e.g. 300 numbers (not one column per word).'],
        ['Learned from context', 'Word2Vec: words appearing in similar contexts get similar vectors.'],
        ['Famous example', 'king − man + woman ≈ queen.'],
        ['Sentence embeddings', 'Models embed whole sentences or documents (used in RAG).'],
        ['Similarity', 'Cosine similarity: 1 = same direction (same meaning), 0 = unrelated.'],
      ],
      analogy: 'A map where Delhi and Gurgaon are close, but Delhi and Chennai are far — embeddings are a map of meanings.',
      hinglish: 'Har word ko numbers ki list bana do jahan milte-julte matlab wale words paas-paas hon — “happy” aur “glad” paas, “happy” aur “table” door.',
      code: `from sentence_transformers import SentenceTransformer, util
m = SentenceTransformer("all-MiniLM-L6-v2")
a, b = m.encode(["How to reset password?", "I forgot my login password"])
print(util.cos_sim(a, b))   # high similarity`, lang: 'python',
      codeNote: 'Different words, same meaning → high cosine similarity. That’s semantic search.',
      points: ['Contextual embeddings (BERT) give different vectors for “bank” (river vs money)', 'Stored in vector databases for search'],
      mistakes: [],
      say: '“Embeddings map words or texts to dense vectors so semantically similar items are close, measured with cosine similarity. Word2Vec learns static word vectors from context; transformer models produce contextual embeddings, and sentence embeddings power semantic search and RAG.”',
      qa: [
        ['What is cosine similarity?', 'The cosine of the angle between two vectors — measures direction, not length: 1 means very similar, 0 unrelated.'],
        ['Static vs contextual embeddings?', 'Static (Word2Vec) gives one vector per word; contextual (BERT) gives a different vector depending on the sentence, so “bank” differs in “river bank” and “bank loan”.'],
      ],
      videos: [cx('word2vec word embeddings')],
    },
    {
      slug: 'ai-attention', track: 'NLP & Transformers', level: 'Intermediate', mins: 8, title: 'The attention mechanism',
      summary: 'Focusing on the words that matter',
      oneLine: 'Attention lets a model look at all the input words and decide how much to focus on each one when producing each output.',
      why: 'The key idea behind transformers and LLMs.',
      steps: [
        ['Old problem', 'Encoder–decoder RNNs squeezed a whole sentence into one vector — long sentences got lost.'],
        ['Attention idea', 'At each output step, look back at all input words with different weights.'],
        ['Weights', 'Scores say how relevant each input word is right now; softmax turns them into percentages.'],
        ['Result', 'A weighted mix of the input — the “context” for this step.'],
      ],
      analogy: 'When translating a sentence, you glance at the specific source words you need for each word you write — not the whole sentence equally.',
      hinglish: 'Har output word banate waqt model input ke har word ko kitna dhyaan de — ye attention decide karta hai, jaise translate karte waqt hum zaroori word pe nazar daalte hain.',
      code: null,
      points: ['Introduced for translation (Bahdanau, 2014)', 'Self-attention: words attend to other words in the same sentence'],
      mistakes: [],
      say: '“Attention computes relevance scores between the current position and all input positions, normalises them with softmax, and takes a weighted sum of the inputs as context. It fixed the bottleneck of fixed-length encodings in seq2seq models and became the core of transformers.”',
      qa: [
        ['What problem did attention solve?', 'The bottleneck of compressing a whole input sequence into one fixed vector, which lost information for long sentences.'],
      ],
      videos: [cx('attention mechanism encoder decoder')],
    },
    {
      slug: 'ai-transformers', track: 'NLP & Transformers', level: 'Advanced', mins: 11, title: 'Transformers: self-attention, Q-K-V, multi-head',
      summary: 'The architecture behind ChatGPT',
      oneLine: 'A transformer reads all tokens at once and uses self-attention so every token can look at every other token to understand context.',
      why: 'The most important architecture in modern AI.',
      steps: [
        ['Embeddings + position', 'Each token becomes a vector; positional encoding adds word order.'],
        ['Q, K, V', 'Each token makes a Query (what I’m looking for), Key (what I contain), Value (what I share).'],
        ['Scores', 'softmax(Q·Kᵀ / √d) — how much each token attends to the others.'],
        ['Mix', 'Each token’s new vector = weighted sum of Values.'],
        ['Multi-head + feed-forward', 'Several attention heads in parallel, then a small MLP; with residuals and LayerNorm, stacked many times.'],
      ],
      analogy: 'In “The animal didn’t cross the street because it was tired”, attention helps “it” look at “animal”, not “street”.',
      hinglish: 'Har word baaki saare words se poochta hai “tum mere liye kitne kaam ke ho?” — aur unki jaankari mila ke apna matlab samajhta hai. Ye self-attention hai.',
      code: `import torch, math
def attention(Q, K, V):
    scores = Q @ K.transpose(-2, -1) / math.sqrt(Q.size(-1))
    weights = torch.softmax(scores, dim=-1)
    return weights @ V`, lang: 'python',
      codeNote: 'Scaled dot-product attention in four lines — the heart of every transformer.',
      points: ['Parallel training → very fast on GPUs', 'Cost grows with sequence length² (context window limits)', 'Decoder uses masked attention so it can’t peek at future tokens'],
      mistakes: [],
      say: '“A transformer encodes tokens with embeddings plus positional information, then applies multi-head self-attention — softmax of Q·Kᵀ over √d times V — followed by feed-forward layers with residual connections and layer normalisation, stacked N times. It parallelises training and captures long-range context.”',
      qa: [
        ['Explain Query, Key and Value.', 'Query is what a token is looking for, Key is what each token offers for matching, and Value is the information passed on. Attention weights come from Q·K and are applied to V.'],
        ['Why divide by √d?', 'To keep dot products from growing large with dimension, which would push softmax into tiny gradients.'],
        ['What is multi-head attention?', 'Running several attention operations in parallel with different learned projections, so the model can capture different kinds of relationships at once.'],
      ],
      videos: [cx('transformer architecture self attention')],
    },
    {
      slug: 'ai-bert-gpt', track: 'NLP & Transformers', level: 'Intermediate', mins: 7, title: 'BERT vs GPT: encoder vs decoder models',
      summary: 'Understanding models vs generating models',
      oneLine: 'BERT is an encoder that reads text in both directions to understand it; GPT is a decoder that reads left-to-right to generate the next word.',
      why: 'A classic comparison question.',
      steps: [
        ['Encoder-only (BERT)', 'Sees the whole sentence; trained by filling in masked words. Great for classification, search, NER.'],
        ['Decoder-only (GPT, Llama, Claude)', 'Sees only earlier words; trained to predict the next word. Great for generation and chat.'],
        ['Encoder–decoder (T5, original Transformer)', 'Reads input, writes output — translation, summarisation.'],
        ['Today', 'Decoder-only models dominate general-purpose AI assistants.'],
      ],
      analogy: 'BERT is a reader who sees the whole page before answering; GPT is a storyteller who keeps adding the next word.',
      hinglish: 'BERT poora sentence dono taraf se padh ke samajhta hai. GPT left se right padh ke agla word likhta jaata hai.',
      code: null,
      points: ['BERT: masked language modelling', 'GPT: causal (next-token) language modelling'],
      mistakes: [],
      say: '“BERT is an encoder-only transformer trained with masked language modelling, so it uses bidirectional context — ideal for understanding tasks. GPT-style models are decoder-only, trained to predict the next token with causal masking — ideal for generation. Encoder–decoder models like T5 suit sequence-to-sequence tasks.”',
      qa: [
        ['Which would you use for sentiment classification and which for a chatbot?', 'BERT-style encoder for classification; GPT-style decoder for a chatbot.'],
      ],
      videos: [cx('BERT GPT')],
    },

    // ====================================================== LLMs & GenAI
    {
      slug: 'ai-genai-intro', track: 'LLMs & GenAI', level: 'Beginner', mins: 6, title: 'What is Generative AI?',
      summary: 'Models that create, not just predict',
      oneLine: 'Generative AI creates new content — text, images, code, audio — by learning the patterns of huge amounts of existing data.',
      why: 'Every GenAI interview starts here.',
      steps: [
        ['Predictive AI', 'Answers a fixed question: spam or not? price?'],
        ['Generative AI', 'Produces something new: an email, a picture, a song.'],
        ['Text', 'Large language models (GPT, Claude, Gemini, Llama).'],
        ['Images', 'Diffusion models (Stable Diffusion, DALL·E).'],
        ['Uses', 'Chatbots, coding assistants, summarising, content drafts, design.'],
      ],
      analogy: 'A predictive model is a judge who picks the winner; a generative model is the artist who paints the picture.',
      hinglish: 'Normal AI sirf decide karta hai (spam hai ya nahi). GenAI naya content banata hai — likhta hai, photo banata hai, code likhta hai.',
      code: null,
      points: ['Built on transformers and diffusion models', 'Risks: hallucination, bias, copyright, misuse'],
      mistakes: [],
      say: '“Generative AI models learn the distribution of their training data and generate new samples from it — LLMs for text and code, diffusion models for images. Unlike predictive models that output a label or number, they produce new content.”',
      qa: [
        ['Generative vs discriminative models?', 'Discriminative models learn the boundary between classes (P(y|x)); generative models learn how the data itself is produced and can create new samples.'],
      ],
      videos: [V.genAiHindi],
    },
    {
      slug: 'ai-llm-how', track: 'LLMs & GenAI', level: 'Beginner', mins: 8, title: 'How LLMs work: tokens, next-token prediction, context window',
      summary: 'A super-powered autocomplete',
      oneLine: 'A large language model reads your text as tokens and keeps predicting the most likely next token, one at a time, to write its answer.',
      why: 'Every GenAI and AI-engineer interview asks this.',
      steps: [
        ['Tokens', 'Text is split into pieces (roughly ¾ of a word each).'],
        ['Embeddings', 'Each token becomes a vector.'],
        ['Transformer layers', 'Dozens of attention layers mix in context from all earlier tokens.'],
        ['Next token', 'The model outputs probabilities for every possible next token and picks one.'],
        ['Repeat', 'That token is added and the loop continues until the answer is done.'],
        ['Context window', 'The maximum number of tokens it can see at once (prompt + answer).'],
      ],
      analogy: 'Your phone’s keyboard suggests the next word — an LLM is that idea trained on a huge part of the internet with billions of parameters.',
      hinglish: 'LLM ek bahut smart autocomplete hai — har baar agla token guess karta hai, use jodta hai, phir agla — aise poora jawab ban jaata hai.',
      code: `from openai import OpenAI   # any LLM provider works similarly
client = OpenAI()
r = client.chat.completions.create(model="gpt-4o-mini",
      messages=[{"role": "user", "content": "Explain closures in one line"}])
print(r.choices[0].message.content)`, lang: 'python',
      codeNote: 'You send messages, the model streams back tokens.',
      points: ['Cost and limits are counted in tokens', 'The model doesn’t “look up” facts — it predicts likely text', 'Knowledge stops at the training cut-off unless you give it context'],
      mistakes: [],
      say: '“An LLM is a decoder-only transformer trained to predict the next token. At inference it tokenises the prompt, runs it through many attention layers, samples a next token from the predicted distribution, appends it, and repeats — all within a fixed context window.”',
      qa: [
        ['What is a token?', 'A chunk of text the model processes — often part of a word; about 4 English characters on average.'],
        ['What is a context window?', 'The maximum number of tokens (input + output) the model can consider at once.'],
        ['Does an LLM search the internet when it answers?', 'Not by itself — it generates from patterns learned in training, unless a tool like search or RAG provides fresh context.'],
      ],
      videos: [hi('how large language models work')],
    },
    {
      slug: 'ai-llm-training', track: 'LLMs & GenAI', level: 'Intermediate', mins: 8, title: 'How LLMs are trained: pre-training, fine-tuning, RLHF',
      summary: 'From internet text to a helpful assistant',
      oneLine: 'LLMs are first pre-trained to predict text from huge datasets, then fine-tuned on instructions, then aligned with human feedback to be helpful and safe.',
      why: 'Shows you understand where model behaviour comes from.',
      steps: [
        ['Pre-training', 'Predict the next token on trillions of tokens of text and code. Learns language and knowledge. Very expensive.'],
        ['Supervised fine-tuning (SFT)', 'Train on example prompts with good answers so it follows instructions.'],
        ['Preference tuning (RLHF / DPO)', 'Humans rank answers; the model learns to prefer the better ones.'],
        ['Safety training', 'Teach it to refuse harmful requests and be honest.'],
      ],
      analogy: 'Pre-training is reading the whole library; fine-tuning is a training programme for a job; RLHF is feedback from customers.',
      hinglish: 'Pehle model poori library padhta hai (pre-training), phir instruction follow karna seekhta hai (fine-tuning), phir insaano ki feedback se behtar banta hai (RLHF).',
      code: null,
      points: ['Base model ≠ chat model', 'Most companies use or fine-tune existing models, not pre-train'],
      mistakes: [],
      say: '“LLMs are pre-trained with next-token prediction on massive corpora, then supervised fine-tuned on instruction–response pairs, then aligned with human preferences via RLHF or DPO, which makes the base model a helpful, safer assistant.”',
      qa: [
        ['What is RLHF?', 'Reinforcement Learning from Human Feedback: humans rank model outputs, a reward model learns those preferences, and the LLM is optimised to produce higher-reward answers.'],
      ],
      videos: [hi('RLHF fine tuning LLM')],
    },
    {
      slug: 'ai-sampling', track: 'LLMs & GenAI', level: 'Beginner', mins: 6, title: 'Temperature, top-p and other generation settings',
      summary: 'Controlling creativity vs focus',
      oneLine: 'Temperature and top-p control how random the model’s word choices are — low for precise answers, higher for creative writing.',
      why: 'Practical question in every LLM app interview.',
      steps: [
        ['Temperature', '0 = always pick the most likely token (focused, repeatable). 1 = more varied.'],
        ['Top-p (nucleus)', 'Only choose from the smallest set of tokens whose probabilities add to p (e.g. 0.9).'],
        ['Top-k', 'Only choose from the k most likely tokens.'],
        ['Max tokens', 'Upper limit on answer length (and cost).'],
        ['Stop sequences', 'Text that ends generation early.'],
      ],
      analogy: 'Temperature is like spice level: 0 for a plain, predictable dish, higher for adventurous flavours.',
      hinglish: 'Temperature kam = seedha, pakka jawab (facts, code). Zyada = creative, alag-alag jawab (kahani, ideas).',
      code: `client.chat.completions.create(model="gpt-4o-mini", messages=msgs,
                               temperature=0.2, top_p=0.9, max_tokens=300)`, lang: 'python',
      codeNote: 'Low temperature for extraction, code and factual Q&A.',
      points: ['Change temperature OR top-p, not both wildly', 'Temperature 0 still isn’t perfectly deterministic on every provider'],
      mistakes: [],
      say: '“Temperature scales the logits before sampling — lower is more deterministic, higher more diverse. Top-p restricts sampling to the smallest set of tokens with cumulative probability p. I use low temperature for factual or structured outputs and higher for creative tasks.”',
      qa: [
        ['What happens at temperature 0?', 'The model (almost) always picks the highest-probability token, giving focused, repeatable output.'],
      ],
      videos: [hi('LLM temperature top p')],
    },
    {
      slug: 'ai-prompting', track: 'LLMs & GenAI', level: 'Beginner', mins: 8, title: 'Prompt engineering',
      summary: 'Getting reliable output from LLMs',
      oneLine: 'Prompt engineering is writing clear instructions, context and examples so the model gives exactly the output you need.',
      why: 'The first skill of any GenAI developer.',
      steps: [
        ['Be specific', 'Say the task, audience, length and format.'],
        ['Give context', 'Paste the relevant data; use clear delimiters.'],
        ['Zero-shot vs few-shot', 'Few-shot = show 2–3 input→output examples.'],
        ['Let it think', 'Ask for step-by-step reasoning on hard problems (chain of thought).'],
        ['Structured output', 'Ask for JSON with a schema so your code can parse it.'],
        ['System prompt', 'Sets the role and rules for the whole conversation.'],
      ],
      analogy: 'Briefing a smart new intern: the clearer your instructions and examples, the better the work.',
      hinglish: 'Model ko naye intern ki tarah samjho — saaf instructions, thoda context, 1-2 examples, aur kis format mein chahiye wo batao.',
      code: `System: You are a strict interviewer for a junior React role.
User: Ask me 3 questions on useEffect, one at a time.
      After each answer, score it 1-5.
      Reply only in JSON: {"question": string, "score": number|null}`, lang: 'text',
      codeNote: 'Role + task + rules + exact output format.',
      points: ['Test prompts on many examples, not one', 'Prompt injection: untrusted text may try to override your instructions'],
      mistakes: ['Vague prompts like “make it better”'],
      say: '“Good prompts state the task, context, constraints and output format; I use system prompts for role and rules, few-shot examples for tricky formats, step-by-step reasoning for hard problems, and structured JSON outputs validated in code — and I evaluate prompts on a test set.”',
      qa: [
        ['Zero-shot vs few-shot prompting?', 'Zero-shot gives only instructions; few-shot adds a few example input→output pairs to show the exact pattern.'],
        ['What is prompt injection?', 'Untrusted input containing instructions that try to override the system’s rules. Mitigate by separating data from instructions, limiting tool permissions and validating outputs.'],
      ],
      videos: [hi('prompt engineering')],
    },
    {
      slug: 'ai-hallucination', track: 'LLMs & GenAI', level: 'Intermediate', mins: 6, title: 'Hallucinations and how to reduce them',
      summary: 'When the model confidently makes things up',
      oneLine: 'A hallucination is when an LLM gives a confident answer that is false, because it predicts likely-sounding text rather than checking facts.',
      why: 'Every production LLM discussion includes this.',
      steps: [
        ['Why it happens', 'The model generates plausible text; it has no built-in fact checker.'],
        ['Ground it', 'Give real sources with RAG and tell it to answer only from them.'],
        ['Allow “I don’t know”', 'Explicitly permit it to say when the context doesn’t contain the answer.'],
        ['Lower temperature', 'Less randomness for factual tasks.'],
        ['Verify', 'Ask for citations, check them in code, add human review for high-stakes answers.'],
      ],
      analogy: 'A student who didn’t study but writes a confident, well-formatted answer anyway.',
      hinglish: 'Model ko pata nahi hota toh bhi bada confident jawab bana deta hai — isse hallucination kehte hain. Sahi source do aur “pata nahi” bolne ki chhoot do.',
      code: null,
      points: ['Measure faithfulness: is every claim supported by the context?', 'Tools (search, calculators) reduce errors'],
      mistakes: [],
      say: '“Hallucinations are fluent but unsupported outputs, because LLMs optimise for likely text, not truth. I reduce them with RAG grounding, instructions to answer only from context and admit uncertainty, lower temperature, citations, tool use and automated faithfulness evaluation.”',
      qa: [
        ['How do you reduce hallucinations?', 'Ground answers in retrieved documents, ask for citations, allow “I don’t know”, lower temperature, use tools for facts and math, and evaluate faithfulness.'],
      ],
      videos: [hi('LLM hallucination')],
    },
    {
      slug: 'ai-finetuning', track: 'LLMs & GenAI', level: 'Advanced', mins: 9, title: 'Fine-tuning, LoRA, QLoRA and quantisation',
      summary: 'Adapting big models cheaply',
      oneLine: 'Fine-tuning trains an existing model further on your examples; LoRA does it cheaply by training small add-on matrices; quantisation shrinks the model to fit smaller GPUs.',
      why: 'Common advanced GenAI question: when to fine-tune vs use RAG.',
      steps: [
        ['When to fine-tune', 'To teach a style, format or narrow skill — not to add changing facts (use RAG for that).'],
        ['Full fine-tuning', 'Update every weight — expensive.'],
        ['LoRA', 'Freeze the model, train tiny low-rank matrices in some layers — far less memory.'],
        ['Quantisation', 'Store weights in 8 or 4 bits instead of 16 — smaller and faster, small quality loss.'],
        ['QLoRA', 'LoRA on a 4-bit model — fine-tune large models on one GPU.'],
      ],
      analogy: 'LoRA is adding sticky notes to a textbook instead of reprinting the whole book.',
      hinglish: 'Poora model dobara train karna mehenga hai. LoRA mein sirf chhote extra hisse train karte hain — jaise kitaab mein sticky notes lagana.',
      code: `from peft import LoraConfig, get_peft_model
config = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"], lora_dropout=0.05)
model = get_peft_model(base_model, config)
model.print_trainable_parameters()   # often < 1% of all weights`, lang: 'python',
      codeNote: 'Only the small LoRA matrices are trained.',
      points: ['Needs clean, high-quality examples (hundreds to thousands)', 'Evaluate before and after on a held-out set'],
      mistakes: ['Fine-tuning to add knowledge that changes weekly'],
      say: '“I fine-tune when I need consistent style, format or a specialised behaviour; for changing knowledge I use RAG. Parameter-efficient methods like LoRA train small low-rank adapters on frozen weights, and QLoRA does this on a 4-bit quantised model, making it feasible on a single GPU.”',
      qa: [
        ['RAG vs fine-tuning?', 'RAG injects up-to-date or private knowledge at query time; fine-tuning changes model weights to teach style, format or skills. They are often combined.'],
        ['What is quantisation?', 'Representing weights with fewer bits (e.g. 4-bit) to cut memory and speed up inference with a small accuracy cost.'],
      ],
      videos: [hi('LoRA QLoRA fine tuning')],
    },
    {
      slug: 'ai-diffusion', track: 'LLMs & GenAI', level: 'Intermediate', mins: 6, title: 'Image generation with diffusion models',
      summary: 'From noise to picture',
      oneLine: 'Diffusion models learn to remove noise step by step, so they can start from pure noise and gradually “develop” an image that matches your text prompt.',
      why: 'Common GenAI breadth question.',
      steps: [
        ['Training: add noise', 'Take real images and add noise in many small steps until they are pure static.'],
        ['Learn to undo', 'Train a network to predict and remove the noise at each step.'],
        ['Generate', 'Start from random noise and denoise step by step.'],
        ['Text guidance', 'A text encoder (like CLIP) steers each step toward your prompt.'],
      ],
      analogy: 'Like a sculptor who starts with a rough block and removes a little at a time until the statue appears.',
      hinglish: 'Pehle photo mein dheere-dheere noise milao, phir model ko ulta karna sikhao. Generate karte waqt noise se shuru karke saaf photo bana deta hai.',
      code: null,
      points: ['Examples: Stable Diffusion, DALL·E, Midjourney', 'Earlier approach: GANs (generator vs discriminator)'],
      mistakes: [],
      say: '“Diffusion models are trained to reverse a gradual noising process; at generation time they iteratively denoise random noise into an image, conditioned on a text embedding. They replaced GANs for most image generation because they train more stably and give higher quality.”',
      qa: [
        ['Diffusion models vs GANs?', 'GANs train a generator against a discriminator — fast sampling but unstable training. Diffusion models learn step-wise denoising — stable training and higher quality, but more sampling steps.'],
      ],
      videos: [hi('diffusion model stable diffusion')],
    },
    {
      slug: 'ai-llm-eval', track: 'LLMs & GenAI', level: 'Advanced', mins: 7, title: 'Evaluating LLM applications',
      summary: 'How to know your AI app is good',
      oneLine: 'You evaluate an LLM app with a fixed test set of real questions, clear scoring rules, automatic graders and some human review — and you re-run it after every change.',
      why: 'Senior GenAI interviews focus heavily on evaluation.',
      steps: [
        ['Build a test set', '50–500 real or realistic inputs with expected answers or criteria.'],
        ['Define metrics', 'Correctness, faithfulness to sources, relevance, format validity, safety, latency, cost.'],
        ['Automatic grading', 'Exact checks for structure; “LLM-as-judge” for quality, spot-checked by humans.'],
        ['Regression testing', 'Re-run on every prompt or model change.'],
        ['Online signals', 'User feedback, thumbs up/down, task completion in production.'],
      ],
      analogy: 'Like a cricket team’s practice sessions with set drills and scores — not just hoping the match goes well.',
      hinglish: 'Asli sawaalon ki ek fixed list banao, har change ke baad us pe test chalao, score dekho — tabhi pata chalega app sach mein achha hai.',
      code: null,
      points: ['Evaluate retrieval and generation separately in RAG', 'Track cost and latency, not only quality'],
      mistakes: ['Judging a prompt on 2–3 handpicked examples'],
      say: '“I build a representative test set, define metrics like correctness, faithfulness, format validity, safety, latency and cost, score with deterministic checks plus calibrated LLM-as-judge and human review, and run it as a regression suite on every change, alongside production feedback.”',
      qa: [
        ['What is LLM-as-a-judge?', 'Using a strong LLM with a clear rubric to grade outputs automatically; it should be checked against human ratings.'],
      ],
      videos: [hi('LLM evaluation')],
    },

    // ====================================================== RAG & Agents
    {
      slug: 'ai-vector-db', track: 'RAG & Agents', level: 'Intermediate', mins: 7, title: 'Vector databases and similarity search',
      summary: 'Finding text by meaning',
      oneLine: 'A vector database stores embeddings and quickly finds the ones most similar in meaning to your query.',
      why: 'The storage layer of every RAG system.',
      steps: [
        ['Embed', 'Turn each text chunk into a vector with an embedding model.'],
        ['Store', 'Save vectors + the original text + metadata.'],
        ['Query', 'Embed the user question the same way.'],
        ['Nearest neighbours', 'Return the top-k closest vectors (cosine similarity).'],
        ['Fast at scale', 'Approximate indexes like HNSW search millions of vectors in milliseconds.'],
      ],
      analogy: 'A librarian who finds books by what they are about, not by exact title words.',
      hinglish: 'Text ko numbers (vectors) mein badal ke rakho. Sawaal aaye toh uska vector banao aur sabse milte-julte vectors dhoondo — matlab se search.',
      code: `-- PostgreSQL with pgvector
CREATE EXTENSION vector;
CREATE TABLE chunks (id serial, content text, embedding vector(384));
SELECT content FROM chunks ORDER BY embedding <=> $1 LIMIT 5;  -- cosine distance`, lang: 'sql',
      codeNote: 'Your Neon Postgres can do vector search with pgvector — no separate database needed.',
      points: ['Options: pgvector, Pinecone, Weaviate, Qdrant, Chroma, FAISS', 'Store metadata for filtering (user, date, type)'],
      mistakes: [],
      say: '“A vector database stores embeddings with metadata and supports fast nearest-neighbour search, usually with approximate indexes like HNSW, using cosine or dot-product similarity. It’s the retrieval layer for semantic search and RAG; pgvector adds this to Postgres.”',
      qa: [
        ['What is approximate nearest neighbour search?', 'Index structures like HNSW that find vectors very close to the best match much faster than checking every vector, trading a tiny bit of accuracy for speed.'],
      ],
      videos: [hi('vector database')],
    },
    {
      slug: 'ai-rag', track: 'RAG & Agents', level: 'Intermediate', mins: 10, title: 'RAG: retrieval-augmented generation',
      summary: 'Let the LLM answer from your documents',
      oneLine: 'RAG finds the most relevant pieces of your own documents and puts them into the prompt, so the LLM answers from real, up-to-date information.',
      why: 'The #1 pattern in real GenAI apps — always asked.',
      steps: [
        ['Load and split', 'Break documents into chunks (e.g. 500 tokens with some overlap).'],
        ['Embed and store', 'Save chunk vectors in a vector database.'],
        ['Retrieve', 'Embed the question, fetch the top-k most similar chunks.'],
        ['Augment', 'Put those chunks into the prompt as context.'],
        ['Generate', 'The LLM answers using only that context, with citations.'],
      ],
      analogy: 'An open-book exam: first find the right pages, then write the answer from them.',
      hinglish: 'Open-book exam jaisa — pehle apni files mein se sahi paragraph dhoondo, phir LLM ko bolo sirf unhi ke basis pe jawab de.',
      code: `question = "What is our refund policy?"
chunks = vector_db.search(embed(question), k=5)
prompt = f"""Answer only from the context. If it isn't there, say you don't know.
Context:
{chr(10).join(c.text for c in chunks)}
Question: {question}"""
answer = llm(prompt)`, lang: 'python',
      codeNote: 'Retrieve → stuff into the prompt → generate. That’s RAG.',
      points: ['No retraining needed to add new documents', 'Reduces hallucination and allows citations', 'Quality depends mostly on retrieval'],
      mistakes: ['Chunks too big (noise) or too small (lost meaning)'],
      say: '“RAG splits documents into chunks, embeds them into a vector store, retrieves the most relevant chunks for each query, and adds them to the prompt so the LLM answers grounded in that context with citations. It keeps knowledge fresh and private without retraining and reduces hallucinations.”',
      qa: [
        ['Explain RAG and why use it.', 'Retrieve relevant documents via embeddings and add them to the prompt. It grounds answers, reduces hallucinations, keeps knowledge up to date and works with private data without retraining.'],
        ['What usually goes wrong in RAG?', 'Poor chunking, weak retrieval (wrong chunks), too much irrelevant context, and the model ignoring the context — so evaluate retrieval separately.'],
      ],
      videos: [V.genAiHindi, hi('RAG retrieval augmented generation')],
    },
    {
      slug: 'ai-rag-advanced', track: 'RAG & Agents', level: 'Advanced', mins: 8, title: 'Better RAG: chunking, hybrid search, re-ranking',
      summary: 'Making retrieval actually good',
      oneLine: 'Good RAG depends on smart chunking, combining keyword and vector search, and re-ranking results before they reach the LLM.',
      why: 'Senior interviews ask how you’d improve a weak RAG system.',
      steps: [
        ['Chunk by structure', 'Split by headings/paragraphs, keep overlap, store titles as metadata.'],
        ['Hybrid search', 'Mix keyword (BM25) and vector search — catches exact names and meaning.'],
        ['Re-rank', 'A cross-encoder re-scores the top 20–50 and keeps the best 5.'],
        ['Query rewriting', 'Rewrite vague or follow-up questions into a clear search query.'],
        ['Evaluate', 'Measure retrieval hit-rate and answer faithfulness separately.'],
      ],
      analogy: 'First grab a stack of possibly useful books quickly, then carefully pick the five best pages.',
      hinglish: 'Pehle keyword + meaning dono se jaldi dher saare results lao, phir re-ranker se sabse best 5 chuno — tab LLM ko do.',
      code: null,
      points: ['Metadata filters (date, product, user) cut noise', 'Parent-child chunks: retrieve small, send bigger context'],
      mistakes: [],
      say: '“To improve RAG I chunk along document structure with overlap and metadata, use hybrid BM25 plus vector retrieval, re-rank candidates with a cross-encoder, rewrite queries for follow-ups, apply metadata filters, and evaluate retrieval recall and answer faithfulness separately.”',
      qa: [
        ['What is re-ranking in RAG?', 'A second, more accurate model (often a cross-encoder) scores retrieved candidates against the query and keeps the most relevant ones for the prompt.'],
      ],
      videos: [hi('advanced RAG hybrid search reranking')],
    },
    {
      slug: 'ai-langchain', track: 'RAG & Agents', level: 'Intermediate', mins: 6, title: 'LangChain and LlamaIndex',
      summary: 'Frameworks for building LLM apps',
      oneLine: 'LangChain and LlamaIndex are libraries that give ready building blocks — prompts, models, loaders, retrievers, memory, agents — for LLM apps.',
      why: 'Most GenAI job descriptions mention them.',
      steps: [
        ['Models', 'One interface for many LLM providers.'],
        ['Prompt templates', 'Reusable prompts with variables.'],
        ['Loaders + splitters', 'Read PDFs, web pages, docs; chunk them.'],
        ['Retrievers + vector stores', 'Plug in any vector DB for RAG.'],
        ['Chains, agents, LangGraph', 'Connect steps; build stateful multi-step agents.'],
      ],
      analogy: 'Like a kitchen with ready ingredients and tools — you still cook, but faster.',
      hinglish: 'LangChain ek toolbox hai — LLM, prompt, document loader, vector DB sab ke ready parts, jinko jod ke jaldi app ban jaati hai.',
      code: `from langchain_core.prompts import ChatPromptTemplate
prompt = ChatPromptTemplate.from_template("Explain {topic} in 3 simple lines.")
chain = prompt | llm          # LCEL: pipe steps together
chain.invoke({"topic": "RAG"})`, lang: 'python',
      codeNote: 'The | operator chains a prompt and a model into one callable.',
      points: ['LlamaIndex focuses on data/RAG; LangChain is broader', 'You can build the same with plain SDK calls'],
      mistakes: [],
      say: '“LangChain and LlamaIndex provide abstractions for LLM apps — model wrappers, prompt templates, document loaders, splitters, retrievers, memory and agents — so you can assemble RAG and agent pipelines quickly, though for simple apps the provider SDK alone is often enough.”',
      qa: [
        ['Do you need LangChain to build a RAG app?', 'No — it speeds things up, but the same pipeline can be built with an embedding API, a vector DB client and the LLM SDK.'],
      ],
      videos: [V.genAiHindi, cx('LangChain')],
    },
    {
      slug: 'ai-function-calling', track: 'RAG & Agents', level: 'Intermediate', mins: 7, title: 'Function calling (tool use)',
      summary: 'Letting the LLM use your code',
      oneLine: 'Function calling lets an LLM ask your app to run a tool — like “get_weather(city)” — and then use the result in its answer.',
      why: 'Foundation of agents and AI features in real products.',
      steps: [
        ['Describe tools', 'Give the model each tool’s name, purpose and parameters (JSON schema).'],
        ['Model decides', 'It replies with a structured call: tool name + arguments.'],
        ['Your code runs it', 'Call the API/database, with your own permission checks.'],
        ['Return the result', 'Send the tool output back to the model.'],
        ['Final answer', 'The model answers using the real data.'],
      ],
      analogy: 'A receptionist who can’t open the safe, but knows exactly which form to fill so the bank officer does it.',
      hinglish: 'LLM khud kaam nahi karta — wo batata hai “ye function in arguments ke saath chalao”. Tumhara code chalata hai aur result wapas deta hai.',
      code: `tools = [{"type": "function", "function": {
  "name": "get_order_status",
  "description": "Look up an order by id",
  "parameters": {"type": "object", "properties": {"order_id": {"type": "string"}}, "required": ["order_id"]}}}]
# model returns: get_order_status({"order_id": "A123"}) → your code runs it`, lang: 'python',
      codeNote: 'The model only suggests the call; your code decides whether to run it.',
      points: ['Validate arguments before running', 'Never give tools more permission than needed'],
      mistakes: ['Letting the model run destructive actions without confirmation'],
      say: '“With function calling I describe tools with JSON schemas; the model returns a structured tool call, my application validates and executes it with proper permissions, and sends the result back so the model can complete the answer — the basis for agents.”',
      qa: [
        ['Does the LLM execute the function itself?', 'No. It only outputs the function name and arguments; your application runs it and returns the result.'],
      ],
      videos: [hi('LLM function calling tool use')],
    },
    {
      slug: 'ai-agents', track: 'RAG & Agents', level: 'Advanced', mins: 9, title: 'AI agents, ReAct, multi-agent systems and MCP',
      summary: 'LLMs that plan and act in a loop',
      oneLine: 'An AI agent is an LLM running in a loop — think, use a tool, look at the result, think again — until the task is done.',
      why: 'The hottest GenAI topic in 2025–26 interviews.',
      steps: [
        ['Goal', 'User gives a task: “find three cheap flights and draft an email”.'],
        ['ReAct loop', 'Reason about the next step → Act (call a tool) → Observe the result → repeat.'],
        ['Memory', 'Short-term (the conversation) and long-term (saved notes / vector store).'],
        ['Multi-agent', 'Several specialised agents (researcher, writer, reviewer) working together.'],
        ['MCP', 'Model Context Protocol — an open standard for connecting models to tools and data sources.'],
        ['Guardrails', 'Limit permissions, ask a human before risky actions, cap the number of steps.'],
      ],
      analogy: 'A personal assistant who can use your phone, calendar and calculator — and checks with you before spending money.',
      hinglish: 'Agent ek LLM hai jo loop mein sochta hai, tool chalata hai, result dekhta hai aur phir aage badhta hai — jab tak kaam poora na ho.',
      code: `while not done and steps < 10:
    action = llm.decide(goal, history, tools)     # think
    if action.type == "final":
        done = True
    else:
        result = run_tool(action)                 # act
        history.append((action, result))         # observe
    steps += 1`, lang: 'python',
      codeNote: 'A step limit and tool permissions keep the agent safe and cheap.',
      points: ['Evaluate on task success rate, cost and steps', 'Frameworks: LangGraph, CrewAI, OpenAI/Anthropic agent SDKs'],
      mistakes: ['No step limit — agents can loop forever and burn money'],
      say: '“An agent is an LLM in a loop that plans, calls tools, observes results and iterates — the ReAct pattern — with short- and long-term memory. In production I add tool permissions, human approval for risky actions, step and cost limits, and evaluate on task success. MCP standardises how agents connect to tools.”',
      qa: [
        ['What is an AI agent?', 'A system where an LLM decides on actions, uses tools, observes outcomes and repeats to complete multi-step goals.'],
        ['What is the ReAct pattern?', 'Interleaving Reasoning (thinking about what to do) and Acting (calling tools), using each observation to plan the next step.'],
      ],
      videos: [hi('AI agents explained'), cx('LangGraph AI agents')],
    },
    {
      slug: 'ai-llm-system-design', track: 'RAG & Agents', level: 'Advanced', mins: 9, title: 'Designing a production LLM app',
      summary: 'Cost, latency, caching, safety, monitoring',
      oneLine: 'A real LLM app is more than a prompt: it needs retrieval, guardrails, caching, streaming, evaluation, monitoring and cost control.',
      why: 'System-design rounds for AI engineers ask exactly this.',
      steps: [
        ['Requirements', 'Users, latency target, budget per request, data privacy.'],
        ['Architecture', 'API → auth → (retrieval) → prompt builder → LLM → output checks → response (streamed).'],
        ['Speed and cost', 'Pick the smallest model that passes evals; cache repeated answers; shorten prompts.'],
        ['Safety', 'Input/output filters, PII masking, prompt-injection defences, rate limits.'],
        ['Operate', 'Log prompts and outputs, track cost per user, run evals on every change, fall back to another model on errors.'],
      ],
      analogy: 'Opening a restaurant isn’t just a good recipe — you need a kitchen flow, hygiene checks, costing and customer feedback.',
      hinglish: 'Sirf prompt likhna kaafi nahi — speed, kharcha, safety, caching aur monitoring sab sochna padta hai tab app production mein chalti hai.',
      code: null,
      points: ['Stream tokens for better perceived speed', 'Route easy queries to cheaper models', 'Semantic cache for repeated questions'],
      mistakes: [],
      say: '“I design LLM apps with an API layer, retrieval, a prompt builder, model routing, output validation and streaming; I control latency and cost with smaller models, caching and prompt trimming; add guardrails for injection, PII and abuse; and run evaluations plus monitoring of quality, cost and errors with model fallbacks.”',
      qa: [
        ['How would you reduce the cost of an LLM feature?', 'Use the smallest model that meets quality, cache frequent answers, trim prompts and retrieved context, batch where possible, and route only hard queries to bigger models.'],
      ],
      videos: [hi('LLM app system design')],
    },

    // ====================================================== AI Basics & Safety
    {
      slug: 'ai-search-basics', track: 'AI Basics & Safety', level: 'Beginner', mins: 7, title: 'Classical AI: agents, search and A*',
      summary: 'The AI topics in university and GATE-style rounds',
      oneLine: 'Classical AI solves problems by searching through possible states, using a heuristic (smart guess) to reach the goal faster.',
      why: 'Asked in campus placements and AI theory rounds.',
      steps: [
        ['Agent', 'Something that senses its environment and acts (PEAS: Performance, Environment, Actuators, Sensors).'],
        ['Uninformed search', 'BFS, DFS, uniform-cost — no idea where the goal is.'],
        ['Heuristic', 'An estimate of distance to the goal (e.g. straight-line distance).'],
        ['A*', 'Expand the node with the lowest f = g (cost so far) + h (estimated cost left).'],
        ['Games', 'Minimax with alpha-beta pruning for chess-like games.'],
      ],
      analogy: 'Google Maps choosing a route: distance already travelled plus straight-line distance remaining.',
      hinglish: 'A* raasta chunta hai: ab tak kitna chale (g) + aage kitna bacha hoga ka andaza (h) — jiska total kam, wahi pehle.',
      code: null,
      points: ['Admissible heuristic (never overestimates) → A* finds the best path', 'Agent types: reflex, model-based, goal-based, utility-based, learning'],
      mistakes: [],
      say: '“A* expands the node with the lowest f(n) = g(n) + h(n), where g is the path cost so far and h a heuristic estimate to the goal; with an admissible heuristic it’s guaranteed to find the optimal path. Uninformed searches like BFS lack that guidance.”',
      qa: [
        ['What makes a heuristic admissible?', 'It never overestimates the true remaining cost to the goal.'],
      ],
      videos: [V.gsAi],
    },
    {
      slug: 'ai-responsible', track: 'AI Basics & Safety', level: 'Intermediate', mins: 7, title: 'Responsible AI: bias, privacy, safety',
      summary: 'Building AI people can trust',
      oneLine: 'Responsible AI means checking for unfair bias, protecting private data, explaining important decisions, and preventing misuse.',
      why: 'Asked more and more, especially at large product companies.',
      steps: [
        ['Bias', 'Skewed training data → unfair results for some groups. Test performance per group.'],
        ['Privacy', 'Don’t send personal data to third parties without consent; mask PII.'],
        ['Explainability', 'SHAP/LIME or simpler models where decisions affect people (loans, hiring).'],
        ['Security', 'Prompt injection, data leakage, jailbreaks — test and defend.'],
        ['Human oversight', 'Humans review high-stakes outputs; clear feedback paths.'],
      ],
      analogy: 'A new medicine is tested on many groups of people before release — AI needs the same care.',
      hinglish: 'AI sabke saath barabar ho, logon ka data safe rahe, bade faisle samjhaye ja sakein, aur galat use na ho — yahi responsible AI hai.',
      code: null,
      points: ['Fairness metrics: compare error rates across groups', 'Document models with model cards'],
      mistakes: [],
      say: '“Responsible AI covers fairness — measuring and mitigating bias across groups; privacy — minimising and protecting personal data; transparency — explainability and model cards; security against prompt injection and data leakage; and human oversight for high-stakes decisions.”',
      qa: [
        ['How would you check a model for bias?', 'Compare metrics like false-positive and false-negative rates across demographic groups, inspect training data balance, and test with counterfactual inputs.'],
      ],
      videos: [hi('responsible AI bias')],
    },
  ],
};
