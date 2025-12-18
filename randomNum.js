const generateOTP=()=> {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
const threeMinutesLater = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() + 3);
  return date;
};

console.log(threeMinutesLater()); // e.g. 2025-08-13T17:43:12.345Z





module.exports = {generateOTP,threeMinutesLater}
