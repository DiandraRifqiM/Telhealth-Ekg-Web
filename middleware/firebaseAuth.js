const { getAuth } = require("firebase-admin/auth");

const attachFirebaseToken = async (req, res, next) => {
  try {
    const userId = req.session.userId;

    const firebaseToken = await getAuth().createCustomToken(userId);

    res.locals.firebaseToken = firebaseToken;

    next();
  } catch (error) {
    console.log(error);
  }
};

module.exports = { attachFirebaseToken };
