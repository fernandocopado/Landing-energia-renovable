import requests
import sys
import json
from datetime import datetime

class EnergyGrowthAPITester:
    def __init__(self, base_url="https://solarleadgen.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.created_lead_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=30)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_create_lead(self):
        """Test creating a new lead"""
        lead_data = {
            "company_name": "Test Solar Company",
            "website": "https://testsolar.com",
            "main_service": "placas_solares",
            "monthly_revenue": "50k-100k",
            "contact_name": "Juan Test",
            "email": "juan@testsolar.com",
            "phone": "+34 600 123 456"
        }
        
        success, response = self.run_test(
            "Create Lead",
            "POST",
            "leads",
            200,
            data=lead_data
        )
        
        if success and 'id' in response:
            self.created_lead_id = response['id']
            print(f"   Created lead ID: {self.created_lead_id}")
        
        return success

    def test_get_leads(self):
        """Test getting all leads"""
        success, response = self.run_test("Get All Leads", "GET", "leads", 200)
        
        if success:
            leads_count = len(response) if isinstance(response, list) else 0
            print(f"   Found {leads_count} leads")
            
            # Check if our created lead exists
            if self.created_lead_id and isinstance(response, list):
                found_lead = any(lead.get('id') == self.created_lead_id for lead in response)
                if found_lead:
                    print(f"   ✅ Created lead found in list")
                else:
                    print(f"   ⚠️  Created lead not found in list")
        
        return success

    def test_update_lead_status(self):
        """Test updating lead status"""
        if not self.created_lead_id:
            print("❌ No lead ID available for status update test")
            return False
        
        # Test valid status update
        success, response = self.run_test(
            "Update Lead Status",
            "PATCH",
            f"leads/{self.created_lead_id}/status",
            200,
            data={"status": "cualificado"}
        )
        
        if success and response.get('status') == 'cualificado':
            print(f"   ✅ Status updated successfully to 'cualificado'")
        
        return success

    def test_invalid_status_update(self):
        """Test updating lead with invalid status"""
        if not self.created_lead_id:
            print("❌ No lead ID available for invalid status test")
            return False
        
        # Test invalid status - should return 400
        success, response = self.run_test(
            "Update Lead Invalid Status",
            "PATCH",
            f"leads/{self.created_lead_id}/status",
            400,
            data={"status": "invalid_status"}
        )
        
        return success

    def test_delete_lead(self):
        """Test deleting a lead"""
        if not self.created_lead_id:
            print("❌ No lead ID available for delete test")
            return False
        
        success, response = self.run_test(
            "Delete Lead",
            "DELETE",
            f"leads/{self.created_lead_id}",
            200
        )
        
        if success:
            print(f"   ✅ Lead deleted successfully")
            # Verify lead is actually deleted
            verify_success, verify_response = self.run_test(
                "Verify Lead Deleted",
                "GET",
                "leads",
                200
            )
            
            if verify_success and isinstance(verify_response, list):
                found_lead = any(lead.get('id') == self.created_lead_id for lead in verify_response)
                if not found_lead:
                    print(f"   ✅ Lead confirmed deleted from database")
                else:
                    print(f"   ⚠️  Lead still exists in database")
        
        return success

    def test_chat_endpoint(self):
        """Test AI chat endpoint"""
        chat_data = {
            "message": "Hola, ¿qué servicios de marketing ofrecen para empresas solares?",
            "session_id": f"test_session_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        }
        
        print(f"   Testing with session_id: {chat_data['session_id']}")
        
        success, response = self.run_test(
            "AI Chat",
            "POST",
            "chat",
            200,
            data=chat_data
        )
        
        if success:
            if 'response' in response and response['response']:
                print(f"   ✅ AI responded: {response['response'][:100]}...")
                if 'session_id' in response:
                    print(f"   ✅ Session ID returned: {response['session_id']}")
            else:
                print(f"   ⚠️  Empty or missing AI response")
        
        return success

    def test_nonexistent_lead_operations(self):
        """Test operations on non-existent lead"""
        fake_id = "nonexistent-lead-id"
        
        # Test updating non-existent lead
        success1, _ = self.run_test(
            "Update Non-existent Lead",
            "PATCH",
            f"leads/{fake_id}/status",
            404,
            data={"status": "cualificado"}
        )
        
        # Test deleting non-existent lead
        success2, _ = self.run_test(
            "Delete Non-existent Lead",
            "DELETE",
            f"leads/{fake_id}",
            404
        )
        
        return success1 and success2

def main():
    print("🚀 Starting EnergyGrowth API Tests")
    print("=" * 50)
    
    tester = EnergyGrowthAPITester()
    
    # Run all tests in sequence
    tests = [
        ("Root API Endpoint", tester.test_root_endpoint),
        ("Create Lead", tester.test_create_lead),
        ("Get All Leads", tester.test_get_leads),
        ("Update Lead Status", tester.test_update_lead_status),
        ("Invalid Status Update", tester.test_invalid_status_update),
        ("AI Chat", tester.test_chat_endpoint),
        ("Non-existent Lead Operations", tester.test_nonexistent_lead_operations),
        ("Delete Lead", tester.test_delete_lead),
    ]
    
    for test_name, test_func in tests:
        try:
            test_func()
        except Exception as e:
            print(f"❌ {test_name} failed with exception: {str(e)}")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())