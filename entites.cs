using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace EM.Core.Models
{
    public class Entity
    {
        public Guid Id { get; set; }
    }

    public class Group : Entity
    {
        public string Name { get; set; }
    }

    public class Class : Entity
    {
        public string Name { get; set; }

        public ICollection<ClassGroup> ClassGroups { get; set; }
        public ICollection<ClassSection> ClassSections { get; set; }
    }

    public class Section : Entity
    {
        [Required]
        [StringLength(50)]
        public string Name { get; set; }

        public ICollection<ClassSection> ClassSections { get; set; }
    }

    public class Subject : Entity
    {
		public string Code { get; set; } 
        [Required]
        [StringLength(256)]
        public string Name { get; set; }

        public ICollection<TeacherSubject> TeacherSubjects { get; set; }
        public ICollection<Result> Results { get; set; }
    }

    public class Teacher : Entity
    {
		 public string IdNumber { get; set; } = string.Empty;
		 public string FirstName { get; set; } = string.Empty;
		 public string LastName { get; set; } = string.Empty;
		 public string Email { get; set; } = string.Empty;
		 public string PhoneNumber { get; set; } = string.Empty;
		

        public ICollection<TeacherSubject> TeacherSubjects { get; set; }
        public ICollection<Result> Results { get; set; }
    }

	// //maybe it will not use
    // public class Type : Entity
	// {
		// public string Name { get; set; }
	// }
	
	public class ExamType : Entity
	{
		public string Name { get; set; }

		public ICollection<Exam> Exams { get; set; }
	}
	
    public class Exam : Entity
    {
		public string code { get; set; }
        public int TotalMarks { get; set; }
        public int PassMarks { get; set; }
        public DateTime Date { get; set; }

        public ICollection<Result> Results { get; set; }
    }
	
	

    public class Result : Entity
    {
        public Guid StudentId { get; set; }
        public Guid ExamId { get; set; }
        public Guid SubjectId { get; set; }
        public Guid TeacherId { get; set; }
        public double Marks { get; set; }

        public Student Student { get; set; }
        public Exam Exam { get; set; }
        public Subject Subject { get; set; }
        public Teacher Teacher { get; set; }
    }

    public class Grade : Entity
    {
        public int MinMark { get; set; }
        public int MaxMark { get; set; }
        [StringLength(2)]
        public string GradeValue { get; set; }
    }
	
	public enum Gender
{
    Male,
    Female,
    None
}

public enum Blood
   {
       [Display(Name = "O+")]
       OPositive,
        [Display(Name = "A+")]
       APositive,
        [Display(Name = "B+")]
       BPositive,
        [Display(Name = "AB+")]
       ABPositive,
        [Display(Name = "AB-")]
       ABNegative,
        [Display(Name = "A-")]
       ANegative,
        [Display(Name = "B-")]
       BNegative,
        [Display(Name = "O-")]
       ONegative

   }


    public class Student : Entity
    {
		public string StudentId { get; set; }
		public string Roll { get; set; }
        public string FirstName { get; set; }
		public string LastName { get; set; }
		
		public string MobileNumber { get; set; }
		public DateTime DateOfBirth { get; set; }
		public Blood BloodType { get; set; }  // Use Blood enum
		public Gender Gender { get; set; }  // Use Gender enum
		
		

        public Guid ClassSectionId { get; set; }
        public Guid GroupId { get; set; }
        public Guid CategoryId { get; set; }

        public ClassSection ClassSection { get; set; }
        public Group Group { get; set; }
        public PricingCategory PricingCategory { get; set; }
        public ICollection<Result> Results { get; set; }
        public ICollection<StudentAttendance> Attendances { get; set; }
        public ICollection<StudentHostel> StudentHostels { get; set; }
        public ICollection<StudentFee> StudentFees { get; set; }
        public ICollection<StudentDiscount> StudentDiscounts { get; set; }
    }

    public class ClassGroup : Entity  
    {
        public Guid ClassId { get; set; }
        public Guid GroupId { get; set; }

        public Class Class { get; set; }
        public Group Group { get; set; }
    }

    public class ClassSection : Entity
    {
        public Guid ClassId { get; set; }
        public Guid SectionId { get; set; }

        public Class Class { get; set; }
        public Section Section { get; set; }
    }
	
    public class StudentClassEnrollment : Entity
	{
		public Guid StudentId { get; set; }
		public Guid ClassSectionId { get; set; }
		public int Roll { get; set; }

		// Navigation properties
		public Student Student { get; set; }
		public ClassSection ClassSection { get; set; }
	}

    public class TeacherSubject : Entity
    {
        public Guid TeacherId { get; set; }
        public Guid SubjectId { get; set; }

        public Teacher Teacher { get; set; }
        public Subject Subject { get; set; }
    }

    public class StudentAttendance : Entity
    {
        public Guid StudentId { get; set; }
        public Guid SubjectId { get; set; }
        public DateTime Date { get; set; }
        public string Status { get; set; }

        public Student Student { get; set; }
        public Subject Subject { get; set; }
    }

    public class TeacherAttendance : Entity
    {
        public Guid TeacherId { get; set; }
        public DateTime Date { get; set; }
        public string Status { get; set; }

        public Teacher Teacher { get; set; }
    }

    public class StaffAttendance : Entity
    {
        public Guid StaffId { get; set; }
        public DateTime Date { get; set; }
        public string Status { get; set; }
    }

    public class IncomeHead : Entity
    {
        [Required]
        public string Name { get; set; }
        [StringLength(256)]
        public string Description { get; set; }
        public bool Active { get; set; }
    }

    public class ExpenseHead : Entity
    {
        [Required]
        public string Name { get; set; }
        [StringLength(256)]
        public string Description { get; set; }
        public bool Active { get; set; }
    }

    public class Income : Entity
    {
        public Guid HeadId { get; set; }
        public DateTime Date { get; set; }
        public decimal Amount { get; set; }

        public IncomeHead IncomeHead { get; set; }
    }

    public class Expense : Entity
    {
        public Guid HeadId { get; set; }
        public DateTime Date { get; set; }
        public decimal Amount { get; set; }

        public ExpenseHead ExpenseHead { get; set; }
    }

    public class Hostel : Entity
    {
        [Required]
        [StringLength(256)]
        public string Name { get; set; }

        public ICollection<StudentHostel> StudentHostels { get; set; }
    }

    public class StudentHostel : Entity
    {
        public Guid StudentId { get; set; }
        public Guid HostelId { get; set; }
        public DateTime DateJoined { get; set; }

        public Student Student { get; set; }
        public Hostel Hostel { get; set; }
    }

    public class HostelAttendance : Entity
    {
        public Guid StudentId { get; set; }
        public DateTime Date { get; set; }
        public string Status { get; set; }

        public Student Student { get; set; }
    }

    public class MealRecord : Entity
    {
        public Guid StudentId { get; set; }
        public DateTime Date { get; set; }
        public string MealType { get; set; }

        public Student Student { get; set; }
    }

    public class FeesType : Entity
    {
        [Required]
        [StringLength(256)]
        public string Description { get; set; }
    }

    public class Fees : Entity
    {
        public Guid TypeId { get; set; }
        public decimal Amount { get; set; }

        public FeesType FeesType { get; set; }
    }

    public class StudentFee : Entity
    {
        public Guid StudentId { get; set; }
        public Guid FeeId { get; set; }
        public DateTime DueDate { get; set; }

        public Student Student { get; set; }
        public Fees Fees { get; set; }
    }

    public class Payment : Entity
    {
        public Guid StudentId { get; set; }
        public Guid FeeId { get; set; }
        public DateTime DatePaid { get; set; }
        public decimal Amount { get; set; }

        public Student Student { get; set; }
        public Fees Fees { get; set; }
    }

    public class Discount : Entity
    {
        [Required]
        [StringLength(256)]
        public string Description { get; set; }

        public decimal DiscountAmount { get; set; }
        public decimal DiscountPercentage { get; set; }
    }

    public class StudentDiscount : Entity
    {
        public Guid StudentId { get; set; }
        public Guid DiscountId { get; set; }

        public Student Student { get; set; }
        public Discount Discount { get; set; }
    }

    public class PricingCategory : Entity
    {
        [Required]
        [StringLength(256)]
        public string Description { get; set; }
    }
}
