const express = require('express');
const router = express.Router();
const RemoteConfigController = require('../Controller/RemoteConfig');

router.post('/insert', RemoteConfigController.insertConfig);
router.post('/get', RemoteConfigController.getConfigs);
router.post('/update/:id', RemoteConfigController.updateConfig);
router.post('/delete/:id', RemoteConfigController.deleteConfig);

module.exports = router;