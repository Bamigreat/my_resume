const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1; // Months are zero-indexed
const day = now.getDate();
const hours = now.getHours();
const minutes = now.getMinutes();

export const getTimeParams = (): any => {
  // Split the input time into hours and minutes

  return {
    now,
    year,
    month,
    day,
    hours,
    minutes: minutes < 10 ? `0${minutes}` : minutes,
  };
};

export const convertToAmPm = (time: string): string => {
  // Split the input time into hours and minutes
  const [hoursString, minutes] = time.split(":");
  const hours = parseInt(hoursString);

  // Determine AM or PM
  const period = hours >= 12 ? "PM" : "AM";

  // Convert hours to 12-hour format
  const hours12 = hours % 12 || 12;

  // Format the time string
  const formattedTime = `${hours12}:${minutes} ${period}`;

  return formattedTime;
};
