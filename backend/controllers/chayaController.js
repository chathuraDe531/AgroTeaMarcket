const ChayaMessage = require('../models/ChayaMessage');
const Rate = require('../models/Rate');

const TEA_KNOWLEDGE_BASE = [
  {
    keywords: ['rate', 'price', 'cost', 'per kg', 'money', 'today rate'],
    handler: async () => {
      const activeRate = await Rate.findOne({ isActive: true }).sort({ effectiveDate: -1 });
      const rateVal = activeRate ? activeRate.ratePerKg : 185.50;
      return `The current market rate for Super Leaf / Grade A tea leaves is Rs. ${rateVal.toFixed(2)} per Kg. Rates are updated daily in accordance with the Tea Board index.`;
    },
  },
  {
    keywords: ['fertilizer', 'urea', 'nutrients', 'soil', 'compost', 'npk'],
    handler: async () => {
      return `For mature tea bushes, apply T65 or U65 fertilizer mixtures during moist soil conditions. Avoid fertilizing during severe droughts or excessively heavy downpours to prevent nutrient leaching.`;
    },
  },
  {
    keywords: ['prun', 'cut', 'bush', 'trim', 'cycle'],
    handler: async () => {
      return `Tea pruning is best carried out before the onset of the inter-monsoon rains. Ensure clean cuts at a 45-degree angle to prevent water collection and die-back fungus.`;
    },
  },
  {
    keywords: ['disease', 'pest', 'blight', 'caterpillar', 'yellow leaf', 'fungus'],
    handler: async () => {
      return `Common tea leaf conditions like Blister Blight or Tea Mosquito Bug can be controlled through proper shade management and copper-based fungicides when humidity is elevated.`;
    },
  },
  {
    keywords: ['sell', 'agent', 'pickup', 'delivery', 'collect'],
    handler: async () => {
      return `You can request a tea pickup directly through the 'Sell' tab in the AgroTea app. Your regional collection agent will be notified and contact you to arrange transport.`;
    },
  },
  {
    keywords: ['weather', 'rain', 'monsoon', 'harvest'],
    handler: async () => {
      return `Moderate rainfall combined with sunny spells produces the highest quality two-leaves-and-a-bud flushes. Pluck early in the morning for optimal leaf hydration and freshness.`;
    },
  },
];

const DEFAULT_RESPONSES = [
  "Based on your recent harvest patterns, keeping moisture levels balanced in the roots will maintain leaf tenderness.",
  "Your monthly supply is looking strong! Remember to handle plucked leaves gently in ventilated baskets to prevent bruising.",
  "Quality tea starts with consistent two-leaves-and-a-bud plucking intervals every 7 to 10 days.",
  "I'm here to help you optimize tea yield, track rates, or schedule collections with your local agent!",
];

// @desc    Send message to Chaya AI assistant
// @route   POST /api/chaya/chat
// @access  Private
const chatWithChaya = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message text is required' });
    }

    const cleanText = text.toLowerCase().trim();

    // Save user message
    await ChayaMessage.create({
      user: req.user._id,
      sender: 'user',
      text: text.trim(),
    });

    // Find smart matching response
    let replyText = null;

    for (const item of TEA_KNOWLEDGE_BASE) {
      if (item.keywords.some((kw) => cleanText.includes(kw))) {
        replyText = await item.handler();
        break;
      }
    }

    if (!replyText) {
      const randomIndex = Math.floor(Math.random() * DEFAULT_RESPONSES.length);
      replyText = DEFAULT_RESPONSES[randomIndex];
    }

    // Save AI message
    const aiMessage = await ChayaMessage.create({
      user: req.user._id,
      sender: 'ai',
      text: replyText,
    });

    res.json({
      success: true,
      data: {
        id: aiMessage._id,
        text: replyText,
        sender: 'ai',
        timestamp: aiMessage.timestamp,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Chaya chat history
// @route   GET /api/chaya/history
// @access  Private
const getChatHistory = async (req, res, next) => {
  try {
    const messages = await ChayaMessage.find({ user: req.user._id })
      .sort({ timestamp: 1 })
      .limit(50);

    res.json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear chat history
// @route   DELETE /api/chaya/history
// @access  Private
const clearChatHistory = async (req, res, next) => {
  try {
    await ChayaMessage.deleteMany({ user: req.user._id });
    res.json({ success: true, message: 'Chat history cleared' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  chatWithChaya,
  getChatHistory,
  clearChatHistory,
};
