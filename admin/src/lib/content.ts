import {
  SCHOOL_POST_CATEGORIES,
  SEED_EVENTS,
  SEED_POSTS,
} from '../../../shared/schoolData';

export const studentsData = [
  { id: 1, rollNo: 'TMS-2024-001', name: 'Aarav Sharma', class: '10', section: 'A', dob: '2009-03-15', gender: 'Male', parentName: 'Rajesh Sharma', parentContact: '+977-9841234567', address: 'Baneshwor, Kathmandu', grade: 'A+', admissionDate: '2015-04-01', avatar: 'AS' },
  { id: 2, rollNo: 'TMS-2024-002', name: 'Priya Thapa', class: '10', section: 'A', dob: '2009-07-22', gender: 'Female', parentName: 'Sita Thapa', parentContact: '+977-9851234567', address: 'Lalitpur, Kathmandu', grade: 'A', admissionDate: '2015-04-01', avatar: 'PT' },
  { id: 3, rollNo: 'TMS-2024-003', name: 'Bikash Gurung', class: '9', section: 'B', dob: '2010-01-10', gender: 'Male', parentName: 'Dipak Gurung', parentContact: '+977-9861234567', address: 'Bhaktapur', grade: 'B+', admissionDate: '2016-04-01', avatar: 'BG' },
  { id: 4, rollNo: 'TMS-2024-004', name: 'Sunita Rai', class: '9', section: 'A', dob: '2010-05-18', gender: 'Female', parentName: 'Kamala Rai', parentContact: '+977-9871234567', address: 'Kirtipur', grade: 'A+', admissionDate: '2016-04-01', avatar: 'SR' },
  { id: 5, rollNo: 'TMS-2024-005', name: 'Rohan Maharjan', class: '8', section: 'A', dob: '2011-09-05', gender: 'Male', parentName: 'Suresh Maharjan', parentContact: '+977-9881234567', address: 'Madhyapur Thimi', grade: 'A', admissionDate: '2017-04-01', avatar: 'RM' },
  { id: 6, rollNo: 'TMS-2024-006', name: 'Anjali Shrestha', class: '8', section: 'B', dob: '2011-11-28', gender: 'Female', parentName: 'Ram Shrestha', parentContact: '+977-9891234567', address: 'Boudha, Kathmandu', grade: 'B', admissionDate: '2017-04-01', avatar: 'AS' },
  { id: 7, rollNo: 'TMS-2024-007', name: 'Sajan Tamang', class: '7', section: 'A', dob: '2012-02-14', gender: 'Male', parentName: 'Pemba Tamang', parentContact: '+977-9801234567', address: 'Swayambhu, Kathmandu', grade: 'A+', admissionDate: '2018-04-01', avatar: 'ST' },
  { id: 8, rollNo: 'TMS-2024-008', name: 'Kriti Adhikari', class: '7', section: 'B', dob: '2012-06-30', gender: 'Female', parentName: 'Hari Adhikari', parentContact: '+977-9811234567', address: 'Balaju, Kathmandu', grade: 'A', admissionDate: '2018-04-01', avatar: 'KA' },
  { id: 9, rollNo: 'TMS-2024-009', name: 'Dipesh Khadka', class: '6', section: 'A', dob: '2013-04-20', gender: 'Male', parentName: 'Bhim Khadka', parentContact: '+977-9821234567', address: 'Tokha, Kathmandu', grade: 'B+', admissionDate: '2019-04-01', avatar: 'DK' },
  { id: 10, rollNo: 'TMS-2024-010', name: 'Nisha Poudel', class: '6', section: 'B', dob: '2013-08-12', gender: 'Female', parentName: 'Gita Poudel', parentContact: '+977-9831234567', address: 'Budhanilkantha', grade: 'A', admissionDate: '2019-04-01', avatar: 'NP' },
  { id: 11, rollNo: 'TMS-2024-011', name: 'Aman Joshi', class: '5', section: 'A', dob: '2014-01-25', gender: 'Male', parentName: 'Krishna Joshi', parentContact: '+977-9841234568', address: 'Kalimati, Kathmandu', grade: 'A+', admissionDate: '2020-04-01', avatar: 'AJ' },
  { id: 12, rollNo: 'TMS-2024-012', name: 'Srijana Bhandari', class: '5', section: 'B', dob: '2014-10-08', gender: 'Female', parentName: 'Laxmi Bhandari', parentContact: '+977-9851234568', address: 'Teku, Kathmandu', grade: 'A', admissionDate: '2020-04-01', avatar: 'SB' },
];

export const classList = ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

export const sections = ['A', 'B', 'C'];

export const postsData = SEED_POSTS;

export const categories = SCHOOL_POST_CATEGORIES;

export const calendarEvents = SEED_EVENTS;
