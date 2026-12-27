export default {
  portfolio: "https://www.jameshurley.ie/",
  dateFormatter: (date) =>
    new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(date),
};
