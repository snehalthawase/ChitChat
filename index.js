// hw updated_at && pop up on delete

const express = require("express");     //require express
const app = express();
const port = 8080;
const mongoose = require("mongoose");           //require mongoose
const path = require("path");                    //require path
const Chat = require("./models/chats.js");
const methodOverride = require('method-override');
const ExpressError = require("./ExpressError");


app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "view"));           //views for ejs
app.set("view engine", "ejs");

main()
    .then((res) => {
        console.log(res);
    })
    .catch((e) => {
        console.log(e);
    })

async function main() {      //define mongoose function 
    await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp');

}


//Index Route
app.get("/chat", async (req, res) => {
    try                      //chat.find is a asynchronous function
    {
        let chats = await Chat.find();
        console.log(chats);
        res.render("index.ejs", { chats });
    } catch (err) {
        next(err);
    }
});


//new route
app.get("/chat/new", (req, res) => {
    //  throw new ExpressError(404,"page not found");   //error handling 
    try {
        res.render("new.ejs");
    } catch (err) {
        next(err);
    }
});

app.post("/chat", (req, res) => {
    let { from, to, message } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: message,
        created_at: new Date(),
    });
    newChat.save()
        .then((res) => {
            console.log(res);
        })
        .catch((e) => {
            console.log(e);
        });
    //   console.log(newChat);
    // res.send("it is working");
    res.redirect("/chat");
});

//using WrapSync

function asyncWrap(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch(err => next(err));
    }
};           // now i  can replace try and catch bt asyncWrap


// NEW-show route    // handling errors in project era in middleware


app.get("/chat/:id",
    asyncWrap(async (req, res, next) => {      //imp write next //while changing id length of id must remian same
        let { id } = req.params;
        let chat = await Chat.findById(id);
        if (!chat) {
            // throw new ExpressError(404,"chat not found");///asynchronous function .
            next(new ExpressError(500, "chat not found"));
        }
        res.render("edit.ejs", { chat });
    }));


//edit route
app.get("/chat/:id/edit",
    asyncWrap(async (req, res) => {

        let { id } = req.params;
        let chat = await Chat.findById(id);
        res.render("edit", { chat });  //here i was facing the peoblem because i was rendering("/edit.ejs")


    }));


//update route
// 
app.put("/chat/:id",
    asyncWrap(async (req, res) => {
        let { id } = req.params;
        let { msg: newMsg } = req.body;
        let updatedChat = await Chat.findByIdAndUpdate(id,               //asynchronous function
            { msg: newMsg },
            { runvalidators: true, new: true }
        );
        console.log(updatedChat),
            res.redirect("/chat");
    }));


app.delete("/chat/:id",
    asyncWrap(async (req, res) => {

        let { id } = req.params;
        let deletedChat = await Chat.findByIdAndDelete(id);
        console.log(deletedChat);
        res.redirect("/chat");
    }));


app.get("/", (req, res) => {

    res.send("working properly")
});

const handleValidationError = (err) => {
    console.log("Validation Error Ocurred plzz follow the rules ");
    return err;
}



//mongoose errors
app.use((err, req, res, next) => {
    console.log(err.name);
    if (err.name === "ValidationError") {
        err = handleValidationError(err);
    }
    next(err);
})

app.use((err, req, res, next) => {
    let { status = 500, message = "ERROR" } = err;
    res.status(status).send(message);
})


app.listen(port, (req, res) => {
    console.log(`listening to port ${port}`);
});







