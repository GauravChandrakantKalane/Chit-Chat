const mongoose = require("mongoose");
const bcryptjs = require('bcryptjs');
const userSchema = mongoose.Schema(
    {
        name: {
            type: "String",
            trim: true,
            required: true
        },
        email: {
            type: "String",
            trim: true,
            required: true,
            unique: true
        },
        password: {
            type: "String",
            trim: true,
            required:true
        },
        pic: {
            type: "String",
            trim: true
        },
        isArchived: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps:true
    }
)

userSchema.methods.matchPassword = async function (password) {
    const value = await bcryptjs.compare(password, this.password);
    return value
}

userSchema.pre('save', async function (next) {
    if (!this.isModified) {
        next();
    }
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
})

const User = mongoose.model("User", userSchema);
module.exports = User;