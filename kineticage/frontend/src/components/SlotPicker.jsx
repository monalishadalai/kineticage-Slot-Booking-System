import { format, parseISO } from 'date-fns';

// Displays available slots grouped by the next 3 days.
// Booked slots are shown disabled/greyed out.
const SlotPicker = ({ days, selectedSlotId, onSelect }) => {
  if (!days || days.length === 0) return null;

  return (
    <div className="space-y-6">
      {days.map((day) => (
        <div key={day.date}>
          <h4 className="text-sm font-semibold text-sage-800 dark:text-sage-100 mb-2">
            {format(parseISO(day.date), 'EEEE, MMM d')}
          </h4>
          {day.slots.length === 0 ? (
            <p className="text-sm text-sage-500 dark:text-sage-400">No slots configured for this day.</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {day.slots.map((slot) => {
                const isSelected = selectedSlotId === slot._id;
                return (
                  <button
                    key={slot._id}
                    type="button"
                    disabled={slot.isBooked}
                    onClick={() => onSelect(slot)}
                    aria-pressed={isSelected}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      slot.isBooked
                        ? 'bg-sage-100 dark:bg-sage-800 text-sage-400 dark:text-sage-600 border-sage-200 dark:border-sage-700 cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-sage-600 text-white border-sage-600'
                        : 'bg-white dark:bg-sage-800 text-sage-700 dark:text-sage-200 border-sage-300 dark:border-sage-600 hover:border-sage-500'
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SlotPicker;
