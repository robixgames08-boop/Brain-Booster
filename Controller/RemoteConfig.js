const RemoteConfig = require('../Models/RemoteConfig');

// 1. Create - Nayi configuration insert karna
exports.insertConfig = async (req, res) => {
  try {
    const newConfig = new RemoteConfig(req.body);
    const savedConfig = await newConfig.save();
    res.status(201).json(savedConfig);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 2. Select - Sabhi ya kisi ek config ko dhundna
exports.getConfigs = async (req, res) => {
  try {
    const configs = await RemoteConfig.find();
    
    // Direct configs bhejne ke bajay, humne use 'data' key ke andar wrap kar diya hai
    res.status(200).json({
      success: true,
      message: "Data fetched successfully",
      data: configs  // Aapka saara data iske andar aayega
    });

  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};
// 3. Update - Mojooda config ko badalna (ID ke dwara)
exports.updateConfig = async (req, res) => {
  try {
    const updated = await RemoteConfig.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // updated data wapas milega
    );
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 4. Delete - Config ko hatana
exports.deleteConfig = async (req, res) => {
  try {
    await RemoteConfig.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Config deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};