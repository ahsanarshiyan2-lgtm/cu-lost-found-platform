export const mockUsers = [
    {
        id: "u1",
        role: "student",
        name: "Aman Sharma",
        email: "aman.sharma@cumail.in",
        phone: "+91 9876543210",
        department: "Computer Science",
        trustScore: 88,
        trustLevel: "gold",
        verificationStatus: "kyc_verified",
        preferredLanguage: "en"
    },
    {
        id: "u2",
        role: "faculty",
        name: "Dr. Neha Bedi",
        email: "neha.bedi@cumail.in",
        phone: "+91 9988776655",
        department: "Student Affairs",
        trustScore: 91,
        trustLevel: "gold",
        verificationStatus: "kyc_verified",
        preferredLanguage: "en"
    },
    {
        id: "u3",
        role: "admin",
        name: "Campus Admin",
        email: "admin@cumail.in",
        phone: "+91 9000000000",
        department: "IT Operations",
        trustScore: 100,
        trustLevel: "gold",
        verificationStatus: "kyc_verified",
        preferredLanguage: "en"
    }
];
export const mockReports = [
    {
        id: "r1",
        type: "lost",
        status: "matched",
        itemName: "Black Leather Wallet",
        category: "Wallet",
        description: "Black wallet with CU student ID and SBI debit card inside.",
        brand: "Wildhorn",
        color: "Black",
        date: "2026-03-26T08:30:00.000Z",
        location: {
            latitude: 30.768,
            longitude: 76.5739,
            address: "Library, Chandigarh University"
        },
        images: [
            {
                id: "img1",
                url: "https://images.unsplash.com/photo-1517254797898-04edd251b3f5?auto=format&fit=crop&w=900&q=80",
                aiLabels: ["wallet", "leather", "black"]
            }
        ],
        aiTags: ["wallet", "student-id", "black", "library"],
        aiSummary: "A black leather wallet likely belonging to a student was lost near the library.",
        ownerId: "u1",
        ownerName: "Aman Sharma",
        approvedByAdmin: true,
        claimWindowOpen: true,
        createdAt: "2026-03-26T09:00:00.000Z",
        updatedAt: "2026-03-27T14:10:00.000Z"
    },
    {
        id: "r2",
        type: "found",
        status: "approved",
        itemName: "Wallet Found Near Library Bench",
        category: "Wallet",
        description: "Found a black wallet beside the bench opposite the circulation desk.",
        color: "Black",
        date: "2026-03-26T09:20:00.000Z",
        location: {
            latitude: 30.7681,
            longitude: 76.574,
            address: "Central Library Bench Area"
        },
        images: [
            {
                id: "img2",
                url: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
                aiLabels: ["wallet", "black"]
            }
        ],
        aiTags: ["wallet", "black", "library", "bench"],
        aiSummary: "A black wallet was found close to the central library seating area.",
        ownerId: "u2",
        ownerName: "Dr. Neha Bedi",
        approvedByAdmin: true,
        claimWindowOpen: true,
        createdAt: "2026-03-26T09:45:00.000Z",
        updatedAt: "2026-03-26T10:10:00.000Z"
    },
    {
        id: "r3",
        type: "lost",
        status: "approved",
        itemName: "Blue JBL Earbuds Case",
        category: "Electronics",
        description: "Lost blue JBL earbuds charging case near the food court.",
        brand: "JBL",
        color: "Blue",
        date: "2026-03-24T13:00:00.000Z",
        location: {
            latitude: 30.7694,
            longitude: 76.5742,
            address: "Food Court, Chandigarh University"
        },
        images: [],
        aiTags: ["earbuds", "jbl", "blue", "food-court"],
        aiSummary: "Blue JBL earbuds case lost around the university food court.",
        ownerId: "u1",
        ownerName: "Aman Sharma",
        approvedByAdmin: true,
        claimWindowOpen: true,
        createdAt: "2026-03-24T13:10:00.000Z",
        updatedAt: "2026-03-24T13:10:00.000Z"
    }
];
export const mockMatches = [
    {
        id: "m1",
        lostReportId: "r1",
        foundReportId: "r2",
        score: 0.94,
        scoreBreakdown: {
            text: 0.96,
            image: 0.88,
            location: 0.97,
            time: 0.93
        },
        explanation: "Both reports describe a black wallet around the library within one hour.",
        createdAt: "2026-03-26T10:00:00.000Z"
    }
];
export const mockConversations = [
    {
        id: "c1",
        reportId: "r1",
        participants: [
            { id: "u1", name: "Aman Sharma", role: "student" },
            { id: "u2", name: "Dr. Neha Bedi", role: "faculty" }
        ],
        latestMessage: "Please confirm the ID card initials before handover.",
        latestMessageAt: "2026-03-27T09:30:00.000Z",
        escalatedToAdmin: false
    }
];
export const mockMessages = [
    {
        id: "msg1",
        conversationId: "c1",
        senderId: "u2",
        senderName: "Dr. Neha Bedi",
        body: "Please confirm the ID card initials before handover.",
        masked: true,
        createdAt: "2026-03-27T09:30:00.000Z"
    }
];
export const mockNotifications = [
    {
        id: "n1",
        type: "match_found",
        title: "Potential match found",
        body: "A wallet found near the library closely matches your lost item.",
        read: false,
        createdAt: "2026-03-26T10:02:00.000Z",
        reportId: "r1"
    }
];
export const mockAnalytics = {
    totalUsers: 2840,
    totalReports: 612,
    lostReports: 390,
    foundReports: 222,
    successfulReturns: 314,
    pendingClaims: 17,
    hotspotLocations: [
        { location: "Library", count: 148 },
        { location: "Food Court", count: 124 },
        { location: "Bus Bay", count: 97 }
    ],
    categoryBreakdown: [
        { category: "Electronics", count: 188 },
        { category: "Wallet", count: 104 },
        { category: "ID Card", count: 76 },
        { category: "Bag", count: 69 }
    ]
};
