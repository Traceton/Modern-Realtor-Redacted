"use client";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import EditFields from "./EditFields";
import LoadingPage from "@/app/components/auth/LoadingPage";

export default function MyAccount({ params }) {
  const [notificationSettings, setNotificationSettings] = useState(null);
  const [agentInfo, setAgentInfo] = useState(null);
  const [defaultState, setDefaultState] = useState(null);
  const [defaultCity, setDefaultCity] = useState(null);
  const [loading, setLoading] = useState(true);

  const session = useSession({ required: true });

  useEffect(() => {
    let getNotificationSettings = async () => {
      const res = await fetch(
        `/api/protected/notificationSettings/${session.data.user.id}`,
        {
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "GET",
        }
      );

      const data = await res.json();

      if (data) {
        setNotificationSettings(data);
      } else {
        alert("error fetching notification settings");
      }
    };
    getNotificationSettings();

    let getAgentInfo = async () => {
      if (session.data.user.roleId == 3) {
        const res = await fetch(
          `/api/protected/agentInfo/agentInfoByAgentId/${session.data.user.id}`,
          {
            headers: {
              "User-Agent": "*",
              "Content-Type": "application/json",
            },
            method: "GET",
          }
        );

        let agentInfoResponse = await res.json();
        if (agentInfoResponse.error) {
          console.log(agentInfoResponse.error);
          alert("There was an problem getting the agent info");
        } else {
          setAgentInfo(agentInfoResponse.agentInfo);
          setDefaultCity(agentInfoResponse.agentInfo.serviceCity);
          setDefaultState(agentInfoResponse.agentInfo.serviceCity.state);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    getAgentInfo();
  }, [session]);

  if (
    session.status == "loading" ||
    !session ||
    !notificationSettings ||
    loading == true
  ) {
    return (
      <div>
        <LoadingPage />
      </div>
    );
  }

  return (
    <div>
      <EditFields
        agentInfo={agentInfo}
        defaultCity={defaultCity}
        defaultState={defaultState}
        notificationSettings={notificationSettings}
        session={session}
      />
    </div>
  );
}
