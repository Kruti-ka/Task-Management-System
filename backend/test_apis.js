const BASE_URL = 'http://127.0.0.1:5000/api/v1';
const testUser = {
    email: `test_${Date.now()}@example.com`,
    password: 'password123'
};

let token = '';
let taskId = '';

async function runTests() {
    try {
        console.log('--- Auth API Tests ---');

        // 1. Register
        console.log('Testing Registration...');
        const regRes = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        const regData = await regRes.json();
        if (!regRes.ok) throw new Error(`Reg failed: ${JSON.stringify(regData)}`);
        console.log('✅ Registration Successful:', regData.message);
        token = regData.data.token;

        // 2. Login
        console.log('Testing Login...');
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testUser.email,
                password: testUser.password
            })
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(`Login failed: ${JSON.stringify(loginData)}`);
        console.log('✅ Login Successful:', loginData.message);

        // 3. Get Me
        console.log('Testing Get Profile...');
        const meRes = await fetch(`${BASE_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const meData = await meRes.json();
        if (!meRes.ok) throw new Error(`Get Profile failed: ${JSON.stringify(meData)}`);
        console.log('✅ Get Profile Successful:', meData.data.user.email);

        console.log('\n--- Task API Tests ---');

        // 4. Create Task
        console.log('Testing Create Task...');
        const createRes = await fetch(`${BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title: 'Test Task from Script',
                description: 'This is a test task created by the verification script'
            })
        });
        const createData = await createRes.json();
        if (!createRes.ok) throw new Error(`Create failed: ${JSON.stringify(createData)}`);
        console.log('✅ Task Creation Successful:', createData.message);
        taskId = createData.data.task.id;

        // 5. Get Tasks
        console.log('Testing Get Tasks...');
        const getTasksRes = await fetch(`${BASE_URL}/tasks`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const getTasksData = await getTasksRes.json();
        if (!getTasksRes.ok) throw new Error(`Get Tasks failed: ${JSON.stringify(getTasksData)}`);
        console.log('✅ Get Tasks Successful, Count:', getTasksData.data.tasks.length);

        // 6. Get Single Task
        console.log('Testing Get Single Task...');
        const getTaskRes = await fetch(`${BASE_URL}/tasks/${taskId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const getTaskData = await getTaskRes.json();
        if (!getTaskRes.ok) throw new Error(`Get Single Task failed: ${JSON.stringify(getTaskData)}`);
        console.log('✅ Get Single Task Successful:', getTaskData.data.task.title);

        // 7. Update Task
        console.log('Testing Update Task...');
        const updateRes = await fetch(`${BASE_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title: 'Updated Test Task',
                status: 'in_progress'
            })
        });
        const updateData = await updateRes.json();
        if (!updateRes.ok) throw new Error(`Update task failed: ${JSON.stringify(updateData)}`);
        console.log('✅ Task Update Successful:', updateData.message);

        // 8. Delete Task
        console.log('Testing Delete Task...');
        const deleteRes = await fetch(`${BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        const deleteData = await deleteRes.json();
        if (!deleteRes.ok) throw new Error(`Delete failed: ${JSON.stringify(deleteData)}`);
        console.log('✅ Task Deletion Successful:', deleteData.message);

        console.log('\n✨ ALL API TESTS PASSED SUCCESSFULLY! ✨');

    } catch (error) {
        console.error('❌ API Test Failed:');
        console.error(error.message);
        process.exit(1);
    }
}

runTests();
