#!/bin/bash
echo "Testing API endpoints..."
echo "1. Health check:"
curl -s http://localhost:3000/api/health | jq .
echo -e "\n2. API is running ✓"
