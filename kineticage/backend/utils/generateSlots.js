const Slot = require('../models/Slot');

// Standard operating hours: 09:00 - 17:00, 1-hour slots
const DEFAULT_TIMES = [
  '09:00', '10:00', '11:00', '12:00',
  '14:00', '15:00', '16:00', '17:00',
];

const formatDate = (d) => d.toISOString().split('T')[0]; // YYYY-MM-DD

// Returns the next `numDays` dates (including today) as YYYY-MM-DD strings
const getUpcomingDates = (numDays = 3) => {
  const dates = [];
  for (let i = 0; i < numDays; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(formatDate(d));
  }
  return dates;
};

// Idempotently ensures slots exist for a service for the next `numDays` days.
// Uses upsert so it is safe to call repeatedly without creating duplicates.
const ensureSlotsForService = async (serviceId, numDays = 3, times = DEFAULT_TIMES) => {
  const dates = getUpcomingDates(numDays);
  const ops = [];

  for (const date of dates) {
    for (const time of times) {
      ops.push({
        updateOne: {
          filter: { serviceId, date, time },
          update: { $setOnInsert: { serviceId, date, time, isBooked: false } },
          upsert: true,
        },
      });
    }
  }

  if (ops.length) {
    await Slot.bulkWrite(ops);
  }
};

module.exports = { getUpcomingDates, ensureSlotsForService, DEFAULT_TIMES };
