import Conversation from "../models/Conversation.js";

export async function getConversations(req,res){

    const conversations=await Conversation.find({

        userId:req.user._id

    })

    .sort({

        updatedAt:-1

    })

    .select("title lastMessage updatedAt isPinned");

    res.json({

        success:true,

        conversations

    });

}

export async function getConversation(req,res){

    const conversation=await Conversation.findOne({

        _id:req.params.id,

        userId:req.user._id

    });

    res.json({

        success:true,

        conversation

    });

}

export async function createConversation(req,res){

    const conversation=await Conversation.create({

        userId:req.user._id,

        title:"New Conversation",

        messages:[]

    });

    res.status(201).json({

        success:true,

        conversation

    });

}

export async function renameConversation(req,res){

    const conversation=await Conversation.findOneAndUpdate(

        {

            _id:req.params.id,

            userId:req.user._id

        },

        {

            title:req.body.title

        },

        {

            new:true

        }

    );

    res.json({

        success:true,

        conversation

    });

}

export async function deleteConversation(req,res){

    await Conversation.findOneAndDelete({

        _id:req.params.id,

        userId:req.user._id

    });

    res.json({

        success:true

    });

}