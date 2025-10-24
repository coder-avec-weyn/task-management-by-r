INSERT INTO clients (name, email, phone, default_rate, notes) VALUES
  ('Acme Corp', 'contact@acmecorp.com', '555-0101', 150.00, 'Enterprise client - website redesign'),
  ('StartupXYZ', 'hello@startupxyz.com', '555-0102', 125.00, 'Mobile app development'),
  ('FinTech Co', 'info@fintechco.com', '555-0103', 175.00, 'API integration project'),
  ('Tech Startup', 'team@techstartup.com', '555-0104', 100.00, 'MVP development')
ON CONFLICT DO NOTHING;

INSERT INTO projects (name, status, client_id, budget, deadline, start_date, description)
SELECT 
  'Website Redesign',
  'Active',
  id,
  25000.00,
  CURRENT_DATE + INTERVAL '60 days',
  CURRENT_DATE - INTERVAL '15 days',
  'Complete website overhaul with modern design'
FROM clients WHERE name = 'Acme Corp'
ON CONFLICT DO NOTHING;

INSERT INTO projects (name, status, client_id, budget, deadline, start_date, description)
SELECT 
  'Dashboard Development',
  'Active',
  id,
  35000.00,
  CURRENT_DATE + INTERVAL '90 days',
  CURRENT_DATE - INTERVAL '30 days',
  'Custom analytics dashboard'
FROM clients WHERE name = 'StartupXYZ'
ON CONFLICT DO NOTHING;

INSERT INTO projects (name, status, client_id, budget, deadline, start_date, description)
SELECT 
  'API Integration',
  'Active',
  id,
  15000.00,
  CURRENT_DATE + INTERVAL '45 days',
  CURRENT_DATE - INTERVAL '10 days',
  'Third-party API integration'
FROM clients WHERE name = 'FinTech Co'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (name, status, priority, project_id, due_date, time_estimate, notes)
SELECT 
  'Fix homepage responsive issues',
  'In Progress',
  'High',
  id,
  CURRENT_DATE,
  8.0,
  'Mobile and tablet breakpoints need adjustment'
FROM projects WHERE name = 'Website Redesign'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (name, status, priority, project_id, due_date, time_estimate, notes)
SELECT 
  'Review design mockups',
  'To Do',
  'Medium',
  id,
  CURRENT_DATE,
  4.0,
  'Client feedback on latest designs'
FROM projects WHERE name = 'Dashboard Development'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (name, status, priority, project_id, due_date, time_estimate, notes)
SELECT 
  'Database optimization',
  'To Do',
  'Urgent',
  id,
  CURRENT_DATE,
  6.0,
  'Query performance improvements needed'
FROM projects WHERE name = 'API Integration'
ON CONFLICT DO NOTHING;