const errorHandler = ( err,req,res,next) => {
    console.error("error:",err.message);
    res.status(err.status || 500).json({
        success : false,
        message: err.message || "oops! something went wrong!",
    });
};
export default errorHandler;


