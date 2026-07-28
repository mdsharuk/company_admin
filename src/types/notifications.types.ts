export type NotificationType = "email" | "sms" | "whatsapp";
export type NotificationCategory = "system" | "task" | "payment" | "application" | "visa" | "follow-up" | "marketing";
export type DeliveryStatus = "Sent" | "Delivered" | "Failed" | "Pending";

export type AppNotification = {
  id: string;
  type: NotificationType;
  category: NotificationCategory;
  message: string;
  relatedRecord: string;
  relatedRecordType: string;
  timestamp: string;
  read: boolean;
};

export type ChannelNotification = {
  id: string;
  recipient: string;
  subject: string;
  preview: string;
  sentDate: string;
  deliveryStatus: DeliveryStatus;
  relatedRecord: string;
};
