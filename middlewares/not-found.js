const notFound = (req, res) => {
    res.status(404);
    res.send("Page Does Not Exist");
}

module.exports = notFound