import { Schema, model } from "mongoose";
import { ICommunity, EStatus, TStats, TContacts} from "../types/types";

const StatsSchema = new Schema<TStats>({
    totalUnits: { type: Number, required: true },
    gateCount: { type: Number, required: true }
}, { _id: false });

const ContactsSchema = new Schema<TContacts>({
    email: { 
        type: String, 
        required: true, 
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email address"] 
    },
    phoneNumber: { type: String, required: true }
}, { _id: false });

const CommunitySchema = new Schema<ICommunity>({
    communityId: { type: String, required: true, unique: true },
    communityName: { type: String, required: true },
    location: { type: String, required: true },
    status: { type: String, enum: Object.values(EStatus), default: EStatus.PENDING },
    stats: { type: StatsSchema, required: true },
    contacts: { type: ContactsSchema, required: true }
});

const Community = model("Community", CommunitySchema);

export default Community;