
import { useState, useMemo } from "react";
import MainLayout from "../../MainLayout";
import "../../../styles/ticketDashboard.css";
import { StyledTable } from "../../../components/StyledTable";
import { SearchContainer, SearchInput } from "../../../components/StyledComponents";
import { Row, Col } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useTickets } from "../../../hooks/ticketing/ticketing_hooks";
import { TicketProps } from "../../../types/Ticketing_drawer";
import { Loader } from "../../../components/Loader";
import { useNavigate } from "react-router-dom";

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const TicketDashboardPage = () => {
    const filters = useMemo(() => ({}), []);
    const { ticket, loading } = useTickets(filters);

    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    // Filter tickets based on search input
    const filtered = useMemo(() => {
        const searchValue = search.trim().toLowerCase();

        return (ticket || []).filter((t: TicketProps) => {
            return (
                (t.TicketNumber?.toLowerCase() || "").includes(searchValue) ||
                (t.RequestName?.toLowerCase() || "").includes(searchValue) ||
                (t.RequestorName?.toLowerCase() || "").includes(searchValue) ||
                (t.RequestForName?.toLowerCase() || "").includes(searchValue) ||
                (t.Status?.toLowerCase() || "").includes(searchValue)
            );
        });
    }, [ticket, search]);

    const allColumns = [
        {
            title: "Ticket Number",
            key: "TicketNumber",
            dataIndex: "TicketNumber",
        },
        {
            title: "Request Type",
            key: "RequestName",
            dataIndex: "RequestName",
        },
        {
            title: "Requestor Name",
            key: "RequestorName",
            dataIndex: "RequestorName",
        },
        {
            title: "Request For",
            key: "RequestForName",
            dataIndex: "RequestForName",
        },
        {
            title: "Status",
            key: "Status",
            dataIndex: "Status",
        },
        {
            title: "Created On",
            key: "CreatedOn",
            dataIndex: "DateCreated",
            render: (text: string) => text ? dayjs(text).fromNow() : "-",
        },
        {
            title: "Date Created",
            key: "DateCreated",
            dataIndex: "DateCreated",
            render: (text: string) => text
                ? dayjs(text).format("YYYY-MM-DD")
                : "-",
        },
    ];

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    };

    if (loading) return <Loader />;

    return (
        <MainLayout title="Service Dashboard">
            <Row gutter={[16, 16]}>
                <Col span={24}>
                    <SearchContainer>
                        <SearchInput
                            placeholder="Search tickets..."
                            style={{ width: "250px" }}
                            suffix={<SearchOutlined />}
                            value={search}
                            onChange={handleSearch}
                        />
                    </SearchContainer>
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 30 }}>
                <Col span={24}>
                    <StyledTable
                        className="table"
                        columns={allColumns}
                        data={filtered}
                        pagination={{ size: "small" }}
                        rowKey="TicketNumber"
                        tableLayout="fixed"
                        onRow={(record: TicketProps) => {
                            const url = `/ticketDetails/${btoa(record.TicketNumber)}`;

                            return {
                                title: "Ctrl + Click to open in a new tab",
                                style: {
                                    fontSize: "12px",
                                    cursor: "pointer",
                                },

                                onClick: (e) => {
                                    if (e.ctrlKey || e.metaKey) {
                                        window.open(url, "_blank");
                                    } else {
                                        navigate(url);
                                    }
                                },

                                onAuxClick: (e) => {
                                    if (e.button === 1) {
                                        window.open(url, "_blank");
                                    }
                                },
                            };
                        }}
                    />
                </Col>
            </Row>
        </MainLayout>
    );
};

export default TicketDashboardPage;
