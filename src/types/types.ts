export enum EAPP_ENV {
    DEVELOPMENT = "development",
    PRODUCTION = "production",
};

export interface ICommunity {
    communityId: string;
    communityName: string;
    location: string;
    status: EStatus;
    stats: TStats;
    contacts: TContacts;
}

export enum EStatus {
    ACTIVE = "active",
    PENDING = "pending",
    SUSPENDED = "suspended",
    DEACTIVATED = "deactivated",
}

export type TContacts =  {
    email: string;
    phoneNumber: string
}

export type TStats = {
    totalUnits: number;
    gateCount: number
}


