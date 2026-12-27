import unittest
from unittest.mock import patch
from fastapi import HTTPException
from main import RUNBOOKS, redact, retrieve, explain, AnalysisRequest

class DiagnosticTests(unittest.TestCase):
    def test_all_patterns(self):
        for rule in RUNBOOKS:
            with self.subTest(rule=rule["id"]):
                self.assertEqual(retrieve(rule["sample"],rule["adapter"])[0]["id"],rule["id"])
    def test_unknown(self):
        self.assertEqual(retrieve("Unrecognized failure"),[])
    def test_masking(self):
        masked=redact('Authorization: Bearer secret-token-value\npassword="example-pass"\nuser@example.com')
        self.assertNotIn("secret-token-value",masked)
        self.assertNotIn("example-pass",masked)
        self.assertNotIn("user@example.com",masked)
    def test_consent(self):
        with self.assertRaises(HTTPException): explain(AnalysisRequest(log="HTTP 401 Unauthorized"))
    @patch("main.call_openai", return_value="Mock explanation")
    def test_model_integration_contract(self, mock_call):
        result=explain(AnalysisRequest(log="HTTP 401 Unauthorized password=abc123", consent_to_api=True))
        self.assertEqual(result["answer"], "Mock explanation")
        self.assertIn("http401",result["runbooks"])
        self.assertNotIn("abc123",mock_call.call_args.args[0])

if __name__ == "__main__":
    unittest.main()
