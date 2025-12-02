CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  description TEXT,
  duration VARCHAR(100),
  price DECIMAL(10,2),
  mode VARCHAR(50),
  tags VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  interested_course_id INT,
  source VARCHAR(50),
  notes TEXT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (interested_course_id) REFERENCES courses(id)
);

CREATE TABLE IF NOT EXISTS demo_bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  course_id INT NOT NULL,
  preferred_datetime DATETIME,
  mode VARCHAR(50),
  status VARCHAR(50),
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE IF NOT EXISTS invoices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255),
  service_description TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'INR',
  status VARCHAR(50) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed some sample courses
INSERT INTO courses (name, category, description, duration, price, mode, tags) VALUES
('Robotics & Automation', 'Robotics', 'Hands-on robotics projects using real kits and simulators.', '3 Months', 25000, 'Offline/Online', 'robotics,automation,hardware'),
('Networking with CCNA', 'Networking', 'Core networking concepts and CCNA exam preparation.', '4 Months', 28000, 'Offline/Online', 'networking,ccna'),
('Ethical Hacking & Cyber Security', 'Security', 'Offensive and defensive security with practical labs.', '4 Months', 32000, 'Offline/Online', 'ethical hacking,security,ec-council'),
('AI & Machine Learning', 'AI/ML', 'ML algorithms, projects and deployment basics.', '4 Months', 35000, 'Offline/Online', 'ai,ml,data'),
('Python & Full Stack Coding', 'Programming', 'Python fundamentals plus web development basics.', '3 Months', 22000, 'Offline/Online', 'python,web,fullstack');


