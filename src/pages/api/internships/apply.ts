import type { NextApiRequest, NextApiResponse } from 'next';

type ApplicationRequest = {
  internshipId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  resumeUrl?: string;
  coverLetter?: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { internshipId, applicantName, applicantEmail, applicantPhone, resumeUrl, coverLetter } = req.body as ApplicationRequest;

    if (!internshipId || !applicantName || !applicantEmail) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: internshipId, applicantName, and applicantEmail are required.'
      });
    }

    // In a production application, save application to database / send notification email
    const applicationId = `app-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    console.log('New Internship Application Received:', {
      applicationId,
      internshipId,
      applicantName,
      applicantEmail,
      applicantPhone,
      resumeUrl,
      submittedAt: new Date().toISOString()
    });

    return res.status(200).json({
      success: true,
      message: 'Application submitted successfully!',
      applicationId,
      details: {
        internshipId,
        applicantName,
        applicantEmail,
        status: 'Under Review',
        submittedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error handling internship application:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process application. Please try again later.'
    });
  }
}
