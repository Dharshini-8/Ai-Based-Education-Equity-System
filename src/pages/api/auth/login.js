export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password, role, name } = req.body;
  if (!email || !role) {
    return res.status(400).json({ message: 'Email and role are required' });
  }

  // Derive real display name if not explicitly provided
  let displayName = name ? name.trim() : '';

  if (!displayName) {
    // Extract name from email (e.g. dharshini.s@gmail.com -> Dharshini S)
    const emailPrefix = email.split('@')[0];
    displayName = emailPrefix
      .replace(/[._-]/g, ' ')
      .split(' ')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    if (role === 'teacher' && !displayName.toLowerCase().startsWith('prof') && !displayName.toLowerCase().startsWith('dr')) {
      displayName = `Prof. ${displayName}`;
    }
  }

  const token = `jwt-token-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
  const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=4361ee&color=fff`;

  const user = {
    id: `user-${Date.now()}`,
    name: displayName,
    email: email.trim(),
    role: role,
    avatar: avatar,
    institution: 'EduEquity Institute'
  };

  return res.status(200).json({
    message: 'Login successful',
    token: token,
    redirect: role === 'student' ? '/dashboard/student' : '/dashboard/teacher',
    user: user
  });
}