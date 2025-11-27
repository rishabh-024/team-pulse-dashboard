import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  members: [
    {
      id: 1,
      name: "Rishabh (You)",
      role: "Frontend Dev",
      status: "Working",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rishabh",
      tasks: [
        { id: 101, title: "Setup Redux Store", dueDate: "2025-11-28", progress: 100, status: "Completed" },
        { id: 102, title: "Integrate Tailwind", dueDate: "2025-11-29", progress: 40, status: "Active" }
      ]
    },
    {
      id: 2,
      name: "Sarah Connors",
      role: "UI Designer",
      status: "Meeting",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      tasks: [
        { id: 201, title: "Design Dashboard Mockups", dueDate: "2025-12-01", progress: 20, status: "Active" }
      ]
    },
    {
      id: 3,
      name: "Tony Stark",
      role: "Tech Lead",
      status: "Offline",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tony",
      tasks: []
    }
  ],
  activityLog: [
    { id: 1, text: "System initialized", time: "09:00 AM", type: "system" }
  ]
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    updateMemberStatus: (state, action) => {
      const { memberId, newStatus } = action.payload;
      const member = state.members.find((m) => m.id === memberId);
      
      if (member) {
        member.status = newStatus;
      }
    },

    assignTask: (state, action) => {
      const { memberId, task } = action.payload;
      const member = state.members.find((m) => m.id === memberId);
      
      if (member) {
        const newTask = {
          id: Date.now(),
          title: task.title,
          dueDate: task.dueDate,
          progress: 0,
          status: "Active"
        };
        member.tasks.push(newTask);

        state.activityLog.unshift({
          id: Date.now(),
          text: `Task "${task.title}" assigned to ${member.name}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'assignment'
        });
      }
    },

    updateTaskProgress: (state, action) => {
      const { memberId, taskId, increment } = action.payload;
      const member = state.members.find((m) => m.id === memberId);
      
      if (member) {
        const task = member.tasks.find((t) => t.id === taskId);
        if (task) {
          let newProgress = task.progress + (increment ? 10 : -10);
          if (newProgress > 100) newProgress = 100;
          if (newProgress < 0) newProgress = 0;

          task.progress = newProgress;
          
          if (task.progress === 100 && task.status !== "Completed") {
            task.status = "Completed";
            
            state.activityLog.unshift({
              id: Date.now(),
              text: `${member.name} completed "${task.title}"! 🎉`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              type: 'success'
            });
          } else if (task.progress < 100) {
            task.status = "Active";
          }
        }
      }
    },

    resetOfflineStatus: (state, action) => {
        const { memberId } = action.payload;
        const member = state.members.find((m) => m.id === memberId);
        if(member && member.status !== 'Offline') {
            member.status = 'Offline';
            state.activityLog.unshift({
                id: Date.now(),
                text: `${member.name} was marked Offline due to inactivity`,
                time: new Date().toLocaleTimeString(),
                type: 'system'
            });
        }
    }
  }
});

export const { updateMemberStatus, assignTask, updateTaskProgress, resetOfflineStatus } = membersSlice.actions;
export default membersSlice.reducer;