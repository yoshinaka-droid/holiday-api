import holiday from "@holiday-jp/holiday_jp";

export default function handler(req, res) {

  const { date } = req.query;

  if (!date) {
    res.status(400).json({
      error: "date parameter required (YYYY-MM-DD)"
    });
    return;
  }

  const targetDate = new Date(date);
  const holidayName = holiday.isHoliday(targetDate);

  res.status(200).json({
    date: date,
    isHoliday: !!holidayName,
    holidayName: holidayName ? holidayName[0].name : null
  });

}