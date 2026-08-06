

// import mongoose from "mongoose";

// const messageSchema = new mongoose.Schema({
//     role: String,
//     content: String
// }, { _id: false });

// const conversationSchema = new mongoose.Schema({

//     userId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true
//     },

//     title: {
//         type: String,
//         default: "New Conversation"
//     },

//     messages: [messageSchema]

// }, { timestamps: true });

// export default mongoose.model(
//     "Conversation",
//     conversationSchema
// );

import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
{
    role:String,
    content:String
},
{_id:false}
);

const conversationSchema=new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    title:{
        type:String,
        default:"New Conversation"
    },

    lastMessage:{
        type:String,
        default:""
    },

    isPinned:{
        type:Boolean,
        default:false
    },

    messages:[messageSchema]

},{
    timestamps:true
});

export default mongoose.model(
    "Conversation",
    conversationSchema
);