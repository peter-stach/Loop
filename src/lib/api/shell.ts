import { notificationsByEnvironment } from "@/lib/mock/notifications";

export async function getNotifications(environment: keyof typeof notificationsByEnvironment) {
  return notificationsByEnvironment[environment];
}
