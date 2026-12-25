import { useState, useEffect } from "react";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import Cookies from "js-cookie";

/** Loads the knowledge base tags of the signed-in account once. */
export function useKnowledgeBaseTags() {
  const [knowledgeBaseTags, setKnowledgeBaseTags] = useState({
    loading: true,
  });
  const updateKnowledgeBaseTags = async () => {
    try {
      const response = await fetch(resolveApiOrigin() + "/api/cloud/knowledge/tags", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
      });
      if (response.status >= 400) {
        const json = await response.json();
        console.error(json);
        return;
      }
      if (!response.ok) return;
      const responseData = await response.json();
      setKnowledgeBaseTags({
        data: responseData.tags,
        loading: false,
      });
    } catch (error) {
      console.error(error);
      setKnowledgeBaseTags({
        data: [],
        loading: false,
        error: error.message,
      });
    }
  };
  useEffect(() => {
    updateKnowledgeBaseTags();
  }, []);
  return knowledgeBaseTags;
}
