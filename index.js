const express = require("express")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

const nodemailer = require("nodemailer");
const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://benii:8d56MWsCMHJu6u5z@cluster0.oqfvfyg.mongodb.net/passkey?appName=Cluster0").then(() => {
    console.log("Connected to db")
}).catch(() => { console.log("Failed") })

const credentials = mongoose.model("credentials", {}, "bulkmail")


app.post("/sendmail", (req, res) => {

    const msg = req.body.msg
    let emaillist = req.body.emaillist
    console.log(msg)

    credentials.find().then((data) => {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: data[0].toJSON().user,
                pass: data[0].toJSON().pass
            },
        });
        new Promise(async (resolve, reject) => {
            try {
                for (let i = 0; i < emaillist.length; i++) {
                    await transporter.sendMail(
                        {
                            from: "benedictaabraham079@gmail.com",
                            to: emaillist[i],
                            subject: "Sending bulk email",
                            text: msg
                        },
                    )
                    console.log("email sent to:" + emaillist[i])
                }
                resolve("Sucess")
            }
            catch (error) {
                reject("Fail")
            }
        }).then(function () {
            res.send(true)
        }).catch(function () {
            res.send(false)
        })
    }).catch((err) => {
        console.log(err)
    })



})

app.listen(8000, () => {
    console.log("Server Started... ")
})