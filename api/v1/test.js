export default function handler(req, res) {

  const { date } = req.query;

  if (!date) {
    res.status(400).json({
      error: "date parameter required"
    });
    return;
  }

  res.status(200).json({
    date: date,
    isHoliday: true,
    holidayName: "TestHoliday"
  });

}