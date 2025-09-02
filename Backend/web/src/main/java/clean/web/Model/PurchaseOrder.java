package clean.web.Model;

import jakarta.persistence.*;

import java.util.Date;
import java.util.List;

//@Entity
//@Table(name = "sales")
public class PurchaseOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private User customer;
    @Temporal(TemporalType.DATE)
    private Date date;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<PurchaseOrderDetail> saleDetail;

    public PurchaseOrder() {}

    public Long getId() {
        return id;
    }

    public List<PurchaseOrderDetail> getSaleDetail() {
        return saleDetail;
    }

    public void setSaleDetail(List<PurchaseOrderDetail> saleDetail) {
        this.saleDetail = saleDetail;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getCustomer() {
        return customer;
    }

    public void setCustomer(User customer) {
        this.customer = customer;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }
}
