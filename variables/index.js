require('dotenv').config();

const PORT = process.env.PORT || 4041
const endMonthDay = 31

module.exports = { 
    PORT,
    endMonthDay
}