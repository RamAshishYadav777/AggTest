const express = require('express');
const router = express.Router();

const lookup = require('../controllers/lookupController');
const group = require('../controllers/groupController');
const combined = require('../controllers/combinedController');

// joins (q1-q10)
router.get('/q1', lookup.q1);
router.get('/q2', lookup.q2);
router.get('/q3', lookup.q3);
router.get('/q4', lookup.q4);
router.get('/q5', lookup.q5);
router.get('/q6', lookup.q6);
router.get('/q7', lookup.q7);
router.get('/q8', lookup.q8);
router.get('/q9', lookup.q9);
router.get('/q10', lookup.q10);

// grouping (q11-q20)
router.get('/q11', group.q11);
router.get('/q12', group.q12);
router.get('/q13', group.q13);
router.get('/q14', group.q14);
router.get('/q15', group.q15);
router.get('/q16', group.q16);
router.get('/q17', group.q17);
router.get('/q18', group.q18);
router.get('/q19', group.q19);
router.get('/q20', group.q20);

// combined (q21-q30)
router.get('/q21', combined.q21);
router.get('/q22', combined.q22);
router.get('/q23', combined.q23);
router.get('/q24', combined.q24);
router.get('/q25', combined.q25);
router.get('/q26', combined.q26);
router.get('/q27', combined.q27);
router.get('/q28', combined.q28);
router.get('/q29', combined.q29);
router.get('/q30', combined.q30);

module.exports = router;
