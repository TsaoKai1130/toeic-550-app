// 「貼文抽字」的一鍵範例文章（1 篇多益閱讀公告、1 封國際貨運 Email）

export interface SamplePassage {
  id: string;
  /** 按鈕上的短名稱 */
  label: string;
  title: string;
  text: string;
}

export const SAMPLE_PASSAGES: SamplePassage[] = [
  {
    id: 'sample-notice',
    label: '多益公告範例',
    title: '公告：辦公室整修搬遷',
    text: `NOTICE TO ALL EMPLOYEES

Please be advised that the main office will be closed for repairs from Monday, June 3, to Friday, June 7. During this period, all employees are supposed to work from the warehouse building on Harbor Road. The facilities team is in charge of the move and will set up desks, printers, and office supplies in advance.

If you have an appointment with a client that week, please confirm the new location with your supervisor as soon as possible. Meetings that cannot be held at the warehouse should be rescheduled or postponed. Employees who need a parking permit must fill out the request form on the company website by Wednesday.

We apologize for any inconvenience and appreciate your cooperation. For questions, please get in touch with Linda Chen in Human Resources.`,
  },
  {
    id: 'sample-freight',
    label: '國際貨運 Email',
    title: 'Email：貨櫃延誤通知',
    text: `Subject: Shipment Delay - Order 4471 / Container to Rotterdam

Dear Mr. Lin,

Thank you for your inquiry about the status of your shipment. Unfortunately, the vessel carrying your container has been delayed due to heavy congestion at the port of Kaohsiung. According to the carrier, the estimated time of arrival in Rotterdam is now May 18, five days later than originally scheduled.

Your cargo has already cleared customs in Taiwan, and the commercial invoice and packing list were sent to your forwarder yesterday. You can check the latest status with the tracking number on our website.

To avoid extra storage charges, we have arranged for the goods to be delivered directly from the terminal to your warehouse. We have also applied a 5% discount to the freight charges for this delay. Please let us know at your earliest convenience if you would like us to expedite the remaining orders by air.

We look forward to your reply.

Best regards,
Amy Wu
Export Coordinator, Pacific Bridge Logistics`,
  },
];
