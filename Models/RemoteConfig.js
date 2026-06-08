const mongoose = require('mongoose');

const RemoteConfigSchema = new mongoose.Schema({
  ads_enabled: { type: Boolean, default: false },
  adstype: { type: String, required: true },
  interstitial_every_n_levels: { type: Number, default: 3 },
  remote_app_version: { type: String, required: true },
  use_test_ids: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('RemoteConfig', RemoteConfigSchema);